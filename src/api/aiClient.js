import { supabase } from "../lib/supabase";

/**
 * Centrally manages AI requests through the n8n webhook.
 * @param {Object} params - Request parameters
 * @param {string} params.model - The AI model to use
 * @param {string} [params.prompt] - The user prompt/query
 * @param {Object} [params.additionalData] - Any extra parameters (e.g., format, tone, input)
 * @returns {Promise<Object>} The AI response result
 */
export async function runAI({ model, prompt, onStream, onCreditUpdate, onPlanUpdate, endpoint, ...additionalData }) {
    const targetEndpoint = endpoint || "https://n8n.srv1196219.hstgr.cloud/webhook/ai/run";

    // 1. Get Supabase session
    const { data, error } = await supabase.auth.getSession();
    if (error || !data.session) {
        throw new Error("User not authenticated");
    }

    const token = data.session.access_token;

    let body;
    let headers = {
        "Authorization": `Bearer ${token}`
    };

    // 2. Prepare request body
    if (additionalData.body instanceof FormData) {
        body = additionalData.body;
    } else if (Object.values(additionalData).some(v => v instanceof Blob || v instanceof File)) {
        const formData = new FormData();
        formData.append('model', model);
        if (prompt) formData.append('prompt', prompt);
        formData.append('request_id', crypto.randomUUID());

        Object.entries(additionalData).forEach(([key, value]) => {
            formData.append(key, value);
        });
        body = formData;
    } else {
        headers["Content-Type"] = "application/json";
        body = JSON.stringify({
            model,
            prompt,
            request_id: crypto.randomUUID(),
            ...additionalData
        });
    }

    let response;
    try {
        console.log(`Calling AI endpoint: ${targetEndpoint} | Model: ${model} | Streaming: ${!!onStream}`);
        response = await fetch(
            targetEndpoint,
            {
                method: "POST",
                headers: headers,
                body: body
            }
        );
    } catch (networkError) {
        console.error("Network error in runAI:", networkError);
        if (networkError.name === 'TypeError') {
            throw new Error("Failed to connect to AI server. This usually happens due to a network issue or missing CORS configuration in the n8n Webhook node.");
        }
        throw networkError;
    }

    if (!response.ok) {
        const errorText = await response.text();
        let errorMessage = `AI request failed with status ${response.status}`;
        try {
            const errorJson = JSON.parse(errorText);
            const dataObj = Array.isArray(errorJson) ? errorJson[0] : errorJson;
            errorMessage = dataObj.message || dataObj.error || errorMessage;
        } catch (e) {
            errorMessage = errorText || errorMessage;
        }
        throw new Error(errorMessage);
    }

    const contentType = response.headers.get("Content-Type") || "";

    // 3. Handle Binary Responses (Files)
    if (contentType.includes("application/pdf") ||
        contentType.includes("image/") ||
        contentType.includes("video/") ||
        contentType.includes("application/octet-stream")) {

        console.log("Detected binary response, returning Blob...");
        const blob = await response.blob();
        return {
            success: true,
            isBlob: true,
            blob: blob,
            url: URL.createObjectURL(blob),
            output: "File received"
        };
    }

    // 4. Handle Streaming / NDJSON response
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let accumulatedContent = '';
    let lastResult = {};
    let rawBuffer = '';

    const processLine = (line) => {
        const trimmed = line.trim();
        if (!trimmed) return;

        try {
            // Check if line contains JSON (might be mixed with text)
            let jsonStr = trimmed;
            let textPrefix = '';

            // If line starts with text and has JSON after it, split them
            const jsonMatch = trimmed.match(/([\{\[].*[\}\]])/);
            if (jsonMatch) {
                jsonStr = jsonMatch[1];
                textPrefix = trimmed.substring(0, jsonMatch.index).trim();
            }

            const parsed = JSON.parse(jsonStr);
            const dataObj = Array.isArray(parsed) ? parsed[0] : parsed;
            console.log("🔍 Parsed response object:", JSON.stringify(dataObj));

            // Check if content field contains a JSON string (double-encoded object or array)
            let actualData = dataObj;
            if (dataObj.content && typeof dataObj.content === 'string' && (dataObj.content.trim().startsWith('{') || dataObj.content.trim().startsWith('['))) {
                try {
                    const nestedJson = JSON.parse(dataObj.content);
                    console.log("🔍 Found nested JSON in content:", JSON.stringify(nestedJson));
                    actualData = nestedJson;
                    // Merge nested data into lastResult so keys like avatar_url are top-level
                    if (typeof nestedJson === 'object' && nestedJson !== null && !Array.isArray(nestedJson)) {
                        lastResult = { ...lastResult, ...nestedJson };
                    }
                } catch (e) {
                    console.log("Content is not JSON, treating as text");
                }
            }

            // Handle metadata updates regardless of success
            const foundCredits = actualData.credits_remaining !== undefined ? actualData.credits_remaining :
                actualData.credits !== undefined ? actualData.credits :
                    actualData.remaining_credits !== undefined ? actualData.remaining_credits :
                        actualData.available_credits;

            if (foundCredits !== undefined) {
                console.log("✅ Credits found in stream/response:", foundCredits, "| Callback exists:", !!onCreditUpdate);
                if (onCreditUpdate) {
                    onCreditUpdate(Number(foundCredits));
                    console.log("✅ Credits updated to:", Number(foundCredits));
                }
            } else {
                console.log("❌ No credits found in response. Keys:", Object.keys(actualData));
            }

            // Handle plan updates
            const foundPlan = actualData.plan || actualData.user_plan || actualData.subscription_plan;
            if (foundPlan !== undefined) {
                console.log("✅ Plan found in stream/response:", foundPlan, "| Callback exists:", !!onPlanUpdate);
                if (onPlanUpdate) {
                    onPlanUpdate(foundPlan);
                    console.log("✅ Plan updated to:", foundPlan);
                }
            } else {
                console.log("❌ No plan found in response. Keys:", Object.keys(actualData));
            }

            // Check for backend errors
            if (dataObj && (dataObj.success === false || dataObj.success === 'false')) {
                const errMsg = dataObj.message || dataObj.error || "AI Request failed";
                const error = new Error(errMsg);
                error.backendError = true;
                error.data = dataObj;
                throw error;
            }

            if (typeof dataObj === 'object' && dataObj !== null && !Array.isArray(dataObj)) {
                lastResult = { ...lastResult, ...dataObj };
            }

            // Accumulate content - use fullResponse if available, otherwise content
            let chunkContent = dataObj.fullResponse || dataObj.content || dataObj.output || (typeof dataObj === 'string' ? dataObj : '');

            // Add any text prefix that was before the JSON
            if (textPrefix && !chunkContent.includes(textPrefix)) {
                chunkContent = textPrefix + chunkContent;
            }

            if (chunkContent) {
                if (dataObj.content && !dataObj.fullResponse) {
                    accumulatedContent += chunkContent;
                } else {
                    // Overwrite for fullResponse/output if it's the first time or we're not expecting stream chunks
                    accumulatedContent = chunkContent;
                }

                if (onStream) onStream(accumulatedContent);
            }
        } catch (e) {
            if (e.backendError) throw e; // Rethrow our own errors

            // Raw text fallback
            if (!trimmed.startsWith('{') && !trimmed.startsWith('[')) {
                accumulatedContent += trimmed;
                if (onStream) onStream(accumulatedContent);
            } else {
                console.warn("Failed to parse JSON chunk:", trimmed, e);
            }
        }
    };

    while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        rawBuffer += chunk;

        let lines = rawBuffer.split('\n');
        rawBuffer = lines.pop();

        for (const line of lines) {
            processLine(line);
        }
    }

    if (rawBuffer.trim()) {
        processLine(rawBuffer);
    }

    // After streaming is complete, check the final result for credits and plan
    console.log("📦 Final accumulated result:", JSON.stringify(lastResult));

    // Extract credits from final result if not already updated
    const finalCredits = lastResult.credits_remaining || lastResult.credits ||
        lastResult.remaining_credits || lastResult.available_credits;
    if (finalCredits !== undefined) {
        console.log("✅ Credits found in final result:", finalCredits, "| Callback exists:", !!onCreditUpdate);
        if (onCreditUpdate) {
            onCreditUpdate(Number(finalCredits));
            console.log("✅ Credits updated to:", Number(finalCredits));
        }
    }

    // Extract plan from final result if not already updated
    const finalPlan = lastResult.plan || lastResult.user_plan || lastResult.subscription_plan;
    if (finalPlan !== undefined) {
        console.log("✅ Plan found in final result:", finalPlan, "| Callback exists:", !!onPlanUpdate);
        if (onPlanUpdate) {
            onPlanUpdate(finalPlan);
            console.log("✅ Plan updated to:", finalPlan);
        }
    }

    return {
        success: true,
        output: accumulatedContent,
        content: accumulatedContent,
        ...lastResult
    };
}
