import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import FeatureLayout from '../components/FeatureLayout';
import SEO from '../components/SEO';
import { PenTool, Download, FileText, CheckCircle, ExternalLink } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { runAI } from '../api/aiClient';

const GenerateDocumentsPage = () => {
    const { setCredits, updatePlan } = useAuth();
    const [prompt, setPrompt] = useState('');
    const [format, setFormat] = useState('PDF');
    const [tone, setTone] = useState('Professional');
    const [isGenerating, setIsGenerating] = useState(false);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [generatedHtml, setGeneratedHtml] = useState('');

    useEffect(() => {
        return () => {
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);

    const handleGenerate = async () => {
        if (!prompt) return;
        setIsGenerating(true);
        setGeneratedHtml('');
        setPreviewUrl(null);

        try {
            // Using the central runAI client
            const result = await runAI({
                model: 'gpt-4o',
                prompt: prompt,
                query: prompt,
                content: prompt,
                type: 'Document Generation',
                format: format,
                tone: tone,
                onCreditUpdate: setCredits,
                onPlanUpdate: updatePlan,
                endpoint: 'https://n8n.srv1196219.hstgr.cloud/webhook/document-generator'
            });

            console.log('Document Generation Response:', result);
            console.log('Response keys:', Object.keys(result));

            let htmlContent = '';
            let textContent = '';

            // 1. Handle blob response (backend may send with binary Content-Type)
            if (result.isBlob && result.blob) {
                try {
                    const blobText = await result.blob.text();
                    console.log('Blob text (first 300 chars):', blobText.substring(0, 300));
                    const parsed = JSON.parse(blobText);
                    const data = Array.isArray(parsed) ? parsed[0] : parsed;
                    if (data.html) {
                        htmlContent = data.html;
                    } else {
                        textContent = data.output || data.content || data.text || blobText;
                    }
                } catch (e) {
                    // Blob is not JSON — could be an actual binary file (real PDF)
                    console.log('Blob is not JSON, treating as binary file');
                    setPreviewUrl(result.url);
                }
            }
            // 2. Handle JSON response with html key
            else if (result.html) {
                htmlContent = result.html;
            }
            // 3. Handle standard text content response
            else {
                if (typeof result === 'string') {
                    textContent = result;
                } else if (Array.isArray(result) && result.length > 0) {
                    htmlContent = result[0].html || '';
                    textContent = result[0].output || result[0].content || result[0].text || '';
                } else {
                    textContent = result.output || result.content || result.text || result.fullResponse || '';
                }
            }

            // Set the content for display
            if (htmlContent) {
                console.log('Setting HTML content for preview');
                setGeneratedHtml(htmlContent);
                // Create a downloadable blob URL
                const blob = new Blob([htmlContent], { type: 'text/html' });
                setPreviewUrl(URL.createObjectURL(blob));
            } else if (textContent && textContent !== 'File received') {
                console.log('Setting text content for markdown preview');
                setGeneratedHtml(textContent);
            } else if (!previewUrl) {
                console.warn('No content returned. Full result:', result);
            }
        } catch (error) {
            console.error('Error generating document:', error);
            alert(`Failed to generate document: ${error.message}`);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <FeatureLayout>
            <SEO title="Generate Documents" />

            {/* Header Card */}
            <div style={cardHeaderStyle} className="fade-in">
                <div style={headerIconCircleStyle}>
                    <PenTool size={28} color="white" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <h1 style={headerTitleStyle}>Document Generator</h1>
                    <span style={headerSubtitleStyle}>Create professional reports, proposals, and contracts in seconds</span>
                </div>
            </div>

            <div className="feature-workspace">
                {/* Left Controls Panel */}
                <div className="feature-panel-left slide-up stagger-enter">

                    <div style={controlGroupStyle}>
                        <label style={labelStyle}>What to create?</label>
                        <textarea
                            style={textareaStyle}
                            className="input-hover"
                            placeholder="Describe the document you need (e.g., 'A professional project proposal for a web development client')..."
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                        />
                    </div>

                    <div style={settingsGroupStyle}>
                        <div style={controlGroupStyle}>
                            <label style={labelStyle}>Format</label>
                            <div style={inputWrapperStyle} className="input-hover">
                                <select
                                    style={selectStyle}
                                    value={format}
                                    onChange={(e) => setFormat(e.target.value)}
                                >
                                    <option>PDF</option>
                                    <option>DOCX</option>
                                    <option>HTML</option>
                                    <option>Markdown</option>
                                </select>
                            </div>
                        </div>
                        <div style={controlGroupStyle}>
                            <label style={labelStyle}>Tone</label>
                            <div style={inputWrapperStyle} className="input-hover">
                                <select
                                    style={selectStyle}
                                    value={tone}
                                    onChange={(e) => setTone(e.target.value)}
                                >
                                    <option>Professional</option>
                                    <option>Casual</option>
                                    <option>Persuasive</option>
                                    <option>Academic</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <button
                        style={{
                            ...generateButtonStyle,
                            opacity: prompt ? 1 : 0.7,
                            cursor: prompt ? 'pointer' : 'not-allowed'
                        }}
                        className="hover-lift ripple"
                        onClick={handleGenerate}
                        disabled={!prompt || isGenerating}
                    >
                        {isGenerating ? 'Generating...' : 'Generate Document'}
                    </button>
                </div>

                {/* Right Preview Panel */}
                <div style={previewPanelStyle} className="feature-preview-panel slide-up-delay chat-panel">
                    {isGenerating ? (
                        <div style={placeholderImageStyle} className="pulse-anim">
                            <PenTool size={48} color="var(--primary-accent, #00c972)" />
                            <span style={{ color: '#64748b', marginTop: '16px', fontWeight: '500' }}>Drafting your content...</span>
                        </div>
                    ) : (generatedHtml || previewUrl) ? (
                        <div style={resultContainerStyle} className="fade-in">
                            <div style={previewHeaderStyle}>
                                <span style={{ fontWeight: '600', color: '#64748b' }}>
                                    Preview ({format})
                                </span>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    {previewUrl && (
                                        <a
                                            href={previewUrl}
                                            download={`document.${format.toLowerCase()}`}
                                            style={{ ...actionButtonStyle, textDecoration: 'none' }}
                                            title={`Download ${format}`}
                                        >
                                            <Download size={16} />
                                        </a>
                                    )}
                                </div>
                            </div>
                            <div style={{ flex: 1, overflowY: 'auto', borderRadius: '8px', backgroundColor: 'white' }}>
                                {generatedHtml && (generatedHtml.trim().startsWith('<!DOCTYPE') || generatedHtml.trim().startsWith('<html')) ? (
                                    <iframe
                                        srcDoc={generatedHtml}
                                        style={{ width: '100%', height: '100%', border: 'none' }}
                                        title="Document Preview"
                                    />
                                ) : generatedHtml ? (
                                    <div className="markdown-body" style={{ padding: '32px', overflowY: 'auto', height: '100%', color: '#1e293b', lineHeight: '1.7', fontSize: '15px' }}>
                                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{generatedHtml}</ReactMarkdown>
                                    </div>
                                ) : previewUrl ? (
                                    <iframe
                                        src={previewUrl}
                                        style={{ width: '100%', height: '100%', border: 'none' }}
                                        title="Document Preview"
                                    />
                                ) : null}
                            </div>
                        </div>
                    ) : (
                        <div style={placeholderImageStyle}>
                            <FileText size={64} color="#e2e8f0" />
                            <span style={{ color: '#94a3b8', marginTop: '16px' }}>Your document will appear here</span>
                        </div>
                    )}
                </div>
            </div>
            <style>
                {`
                html, body {
                    overflow: hidden !important;
                    height: 100% !important;
                    margin: 0 !important;
                    padding: 0 !important;
                }
                .chat-panel {
                    transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
                    border: 1px solid transparent;
                }
                .chat-panel:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 12px 40px rgba(0,0,0,0.12) !important;
                    border-color: var(--primary-accent, #00c972) !important;
                }
                .fade-in { animation: fadeIn 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; opacity: 0; }
                .slide-up { animation: slideUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; opacity: 0; transform: translateY(30px); }
                .slide-up-delay { animation: slideUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) 0.15s forwards; opacity: 0; transform: translateY(30px); }
                @keyframes fadeIn { to { opacity: 1; } }
                @keyframes slideUp { to { opacity: 1; transform: translateY(0); } }
                
                .input-hover { transition: all 0.3s; border: 1px solid transparent; }
                .input-hover:hover, .input-hover:focus-within { 
                    transform: translateY(-2px); 
                    box-shadow: 0 8px 25px rgba(0,0,0,0.2) !important; 
                    background-color: #1e293b !important;
                    border-color: var(--primary-accent, #00c972) !important;
                }
                
                .hover-lift {
                    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
                    background-size: 200% auto;
                    background-image: linear-gradient(to right, #00c972 0%, #00ea87 51%, #00c972 100%);
                }
                .hover-lift:hover {
                    transform: scale(1.02) translateY(-2px);
                    box-shadow: 0 6px 20px rgba(0, 201, 114, 0.4) !important;
                    background-position: right center;
                }
                .pulse-anim { animation: pulse 2s infinite ease-in-out; }
                @keyframes pulse { 0% { opacity: 0.6; } 50% { opacity: 1; } 100% { opacity: 0.6; } }

                @media (max-width: 768px) {
                    .feature-preview-panel {
                        min-height: 400px;
                        width: 100%;
                        margin-top: 20px;
                    }
                }

                select option {
                    background-color: #0f172a !important;
                    color: #00c972 !important;
                    padding: 10px;
                }
                
                /* Hide scrollbars for all elements */
                * {
                    scrollbar-width: none !important;
                    -ms-overflow-style: none !important;
                }
                *::-webkit-scrollbar {
                    display: none !important;
                }
                .markdown-body h1, .markdown-body h2, .markdown-body h3, .markdown-body h4 {
                    color: #0f172a !important;
                    margin-top: 24px !important;
                    margin-bottom: 12px !important;
                    font-weight: 700 !important;
                }
                .markdown-body p { margin-bottom: 14px !important; }
                .markdown-body ul, .markdown-body ol { margin-bottom: 14px !important; padding-left: 24px !important; }
                .markdown-body li { margin-bottom: 6px !important; }
                .markdown-body code { background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-size: 13px; }
                .markdown-body pre { background: #f1f5f9; padding: 16px; border-radius: 8px; overflow-x: auto; }
                .markdown-body blockquote { border-left: 4px solid #00c972; padding-left: 16px; color: #64748b; margin: 16px 0; }
                .markdown-body table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
                .markdown-body th, .markdown-body td { border: 1px solid #e2e8f0; padding: 8px 12px; text-align: left; }
                .markdown-body th { background: #f8fafc; font-weight: 600; }
                `}
            </style>
            <style>
                {`
                select option {
                    background-color: #0f172a !important;
                    color: white !important;
                }
                select optgroup {
                    background-color: #0f172a !important;
                    color: #94a3b8 !important;
                }
                `}
            </style>
        </FeatureLayout>
    );
};

// Styles
const pageStyle = { display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', overflow: 'hidden', backgroundColor: 'transparent', position: 'relative' };
const contentStyle = { display: 'flex', flex: 1, overflow: 'hidden', position: 'relative' };
const mainContentStyle = { flex: 1, padding: '24px', backgroundColor: 'transparent', overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative' };
const cardHeaderStyle = { backgroundColor: '#0f172a', borderRadius: '20px', padding: '28px', color: 'white', display: 'flex', alignItems: 'center', gap: '20px', boxShadow: '0 10px 25px rgba(15, 23, 42, 0.2)', position: 'relative', overflow: 'hidden', flexShrink: 0 };
const headerIconCircleStyle = { width: '56px', height: '56px', borderRadius: '16px', backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.2)' };
const headerTitleStyle = { margin: 0, fontSize: '24px', fontWeight: '800', letterSpacing: '-0.5px' };
const headerSubtitleStyle = { fontSize: '14px', color: '#cbd5e1', marginTop: '6px', fontWeight: '400' };
const workspaceStyle = { display: 'flex', gap: '24px', flex: 1, minHeight: 0, overflow: 'hidden' };
const controlsPanelStyle = { flex: '0 0 360px', display: 'flex', flexDirection: 'column', gap: '24px', overflowY: 'auto' };
const previewPanelStyle = { flex: 1, backgroundColor: '#1e293b', borderRadius: '24px', boxShadow: 'inset 0 0 20px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', border: '1px solid #334155', position: 'relative' };
const controlGroupStyle = { display: 'flex', flexDirection: 'column', gap: '10px' };
const labelStyle = { fontWeight: '700', fontSize: '13px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px', marginLeft: '4px' };
const textareaStyle = { width: '100%', padding: '16px', borderRadius: '12px', border: 'none', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', resize: 'none', height: '140px', fontSize: '15px', fontFamily: 'inherit', outline: 'none', color: 'white', backgroundColor: '#0f172a' };
const settingsGroupStyle = { display: 'flex', gap: '16px', marginTop: '10px' };
const inputWrapperStyle = { backgroundColor: 'transparent', borderRadius: '12px', padding: '12px 16px', display: 'flex', alignItems: 'center', flex: 1, boxShadow: '0 2px 5px rgba(0,0,0,0.1)', cursor: 'pointer', border: 'none' };
const selectStyle = {
    width: '100%',
    border: 'none',
    outline: 'none',
    fontSize: '14px',
    fontWeight: '600',
    backgroundColor: '#1e293b',
    cursor: 'pointer',
    color: 'white',
    appearance: 'none',
    backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpath d='m6 9 6 6 6-6'/%3e%3c/svg%3e")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 0px center',
};
const generateButtonStyle = { marginTop: 'auto', backgroundColor: '#00c972', color: 'white', border: 'none', borderRadius: '16px', padding: '18px', fontSize: '16px', fontWeight: '700', cursor: 'pointer', width: '100%', boxShadow: '0 10px 15px -3px rgba(0, 201, 114, 0.2)', letterSpacing: '0.5px', flexShrink: 0 };
const placeholderImageStyle = { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: 0.8 };
const resultContainerStyle = { width: '100%', height: '100%', display: 'flex', flexDirection: 'column', padding: '24px', overflowY: 'auto', backgroundColor: 'white', color: '#1e293b' };
const previewHeaderStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexShrink: 0 };
const actionButtonStyle = { width: '36px', height: '36px', borderRadius: '8px', border: 'none', backgroundColor: 'white', color: '#475569', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' };
const documentPaperStyle = { flex: 1, backgroundColor: 'white', borderRadius: '4px', padding: '48px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', overflowY: 'auto', maxWidth: '800px', margin: '0 auto', width: '100%' };

export default GenerateDocumentsPage;
