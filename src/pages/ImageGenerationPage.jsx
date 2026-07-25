import React, { useState } from 'react';
import FeatureLayout from '../components/FeatureLayout';
import SEO from '../components/SEO';
import { Image as ImageIcon, Star, Download } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { runAI } from '../api/aiClient';

const ImageGenerationPage = () => {
    const { setCredits, checkCredits, updatePlan } = useAuth();
    const [prompt, setPrompt] = useState('');
    const [model, setModel] = useState('GPT-Image-1.5');
    const [quality, setQuality] = useState('Standard (Recommended)');
    const [size, setSize] = useState('Auto');
    const [background, setBackground] = useState('Auto (Recommended)');
    const [solidColor, setSolidColor] = useState('#ffffff');

    // New state for generation
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedImage, setGeneratedImage] = useState(null);
    const [imageError, setImageError] = useState(false);

    const handleDownload = async () => {
        if (!generatedImage) return;
        try {
            const response = await fetch(generatedImage);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `generated-image-${Date.now()}.png`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (error) {
            console.error('Download failed:', error);
            window.open(generatedImage, '_blank');
        }
    };

    const handleGenerate = async () => {
        if (!prompt.trim()) {
            alert('Please enter a prompt');
            return;
        }

        setIsGenerating(true);
        setGeneratedImage(null);
        setImageError(false);

        try {
            // Using the central runAI client
            const result = await runAI({
                model: 'GPT-Image-1',
                prompt: prompt,
                type: 'Image Generation',
                quality: quality,
                size: size,
                background: background === 'Solid Color' ? `Solid Color ${solidColor}` : background,
                onCreditUpdate: setCredits,
                onPlanUpdate: updatePlan
            });

            console.log('Image Generation Response:', result);

            // Robust error detection (handles nested stringified JSON errors)
            const getInnerError = (obj) => {
                if (!obj) return null;
                // 1. Direct check
                if (obj.success === false || obj.error || obj.message === 'Insufficient credits') {
                    return obj.message || obj.error || 'Generation failed';
                }
                // 2. Peer into stringified fields
                const fields = ['output', 'content', 'data'];
                for (const field of fields) {
                    if (typeof obj[field] === 'string' && (obj[field].includes('"success":false') || obj[field].includes('"message":"Insufficient credits"'))) {
                        try {
                            const nested = JSON.parse(obj[field]);
                            if (nested.success === false || nested.message === 'Insufficient credits') {
                                return nested.message || 'Generation failed';
                            }
                        } catch (e) { }
                    }
                }
                return null;
            };

            const backendError = getInnerError(result);
            if (backendError) {
                console.error('Backend reported error:', backendError);
                // Try to find credits in nested structure if possible
                const creditsUpdate = result.credits_remaining ?? (typeof result.output === 'string' && result.output.includes('credits_remaining') ? JSON.parse(result.output).credits_remaining : undefined);
                if (creditsUpdate !== undefined) setCredits(creditsUpdate);

                alert(`Generation failed: ${backendError}`);
                return;
            }

            // Centralized robust URL extraction
            const deepExtractUrl = (obj) => {
                if (!obj) return null;
                // If it's an error packet, don't look for URLs inside
                if (obj.success === false || obj.message === 'Insufficient credits') return null;

                if (typeof obj === 'string') {
                    const trimmed = obj.trim().replace(/^["']|["']$/g, '');
                    // Enhanced check: find first URL-like string in the text
                    const urlMatch = trimmed.match(/(https?:\/\/[^\s"']+)/i);
                    if (urlMatch) return urlMatch[1];

                    if (trimmed.startsWith('data:') || trimmed.startsWith('blob:')) {
                        return trimmed;
                    }
                    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
                        try { return deepExtractUrl(JSON.parse(trimmed)); } catch (e) { return null; }
                    }
                    return null;
                }
                if (Array.isArray(obj)) {
                    for (const item of obj) {
                        const found = deepExtractUrl(item);
                        if (found) return found;
                    }
                    return null;
                }
                if (typeof obj === 'object') {
                    // Check priority keys
                    const priorityKeys = ['avatar_url', 'avatar_image_url', 'image', 'imageUrl', 'url', 'output', 'content', 'data'];
                    for (const key of priorityKeys) {
                        const found = deepExtractUrl(obj[key]);
                        if (found) return found;
                    }
                    // Check all other keys except known error ones
                    for (const key in obj) {
                        if (!priorityKeys.includes(key) && key !== 'message' && key !== 'error') {
                            const found = deepExtractUrl(obj[key]);
                            if (found) return found;
                        }
                    }
                }
                return null;
            };

            const imageUrl = deepExtractUrl(result);
            console.log('Final Parsed Image URL:', imageUrl);

            if (imageUrl) {
                setGeneratedImage(imageUrl);

                // Re-sync credits
                checkCredits();
            } else {
                console.error('Could not extract image URL from response:', result);
                const msg = backendError || 'No viewable URL was found in the response.';
                alert(`Image Generation Issue: ${msg}`);
            }

        } catch (error) {
            console.error('Generation failed:', error);
            alert(`Generation failed: ${error.message}`);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <FeatureLayout>
            <SEO title="Image Generation" />

            {/* Dark Blue Header Card */}
            <div style={cardHeaderStyle} className="fade-in">
                <div style={headerIconCircleStyle}>
                    <ImageIcon size={24} color="var(--primary-accent)" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <h1 style={headerTitleStyle}>GPT-Image-Generator</h1>
                        <div style={{ display: 'flex', gap: '2px' }}>
                            <Star size={16} fill="#FFD700" stroke="none" className="star-anim" />
                            <Star size={16} fill="#FFD700" stroke="none" className="star-anim" />
                            <Star size={16} fill="#FFD700" stroke="none" className="star-anim" />
                        </div>
                    </div>
                    <span style={headerSubtitleStyle}>State-of-the-art image generation model</span>
                </div>
            </div>

            <div className="feature-workspace">
                {/* Left Control Panel */}
                <div className="feature-panel-left slide-up stagger-enter" style={{ overflowY: 'auto' }}>

                    {/* Model Selector */}
                    <div style={controlGroupStyle}>
                        <label style={labelStyle}>Model</label>
                        <div style={inputWrapperStyle} className="input-hover">
                            <select
                                style={selectStyle}
                                value={model}
                                onChange={(e) => setModel(e.target.value)}
                            >
                                <optgroup label="ChatGPT">
                                    <option>GPT-Image-1.5</option>
                                    <option>GPT-Image-1</option>
                                    <option>GPT-Image-1 Mini</option>
                                </optgroup>
                                <optgroup label="Google Gemini">
                                    <option>Imagen 4 Ultra</option>
                                    <option>Imagen 4 Standard</option>
                                    <option>Imagen 4 Fast</option>
                                </optgroup>
                            </select>
                        </div>
                    </div>

                    {/* Prompt Input */}
                    <div style={controlGroupStyle}>
                        <label style={labelStyle}>Prompt</label>
                        <textarea
                            style={textareaStyle}
                            className="input-hover"
                            placeholder="Write your prompt..."
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                        />
                    </div>

                    {/* Settings Group */}
                    <div style={settingsGroupStyle}>
                        <div style={controlGroupStyle}>
                            <label style={labelStyle}>Quality</label>
                            <div style={inputWrapperStyle} className="input-hover">
                                <select
                                    style={selectStyle}
                                    value={quality}
                                    onChange={(e) => setQuality(e.target.value)}
                                >
                                    <option>Draft (Fast)</option>
                                    <option>Standard (Recommended)</option>
                                    <option>High</option>
                                    <option>Ultra (Best Quality)</option>
                                </select>
                            </div>
                        </div>
                        <div style={controlGroupStyle}>
                            <label style={labelStyle}>Size</label>
                            <div style={inputWrapperStyle} className="input-hover">
                                <select
                                    style={selectStyle}
                                    value={size}
                                    onChange={(e) => setSize(e.target.value)}
                                >
                                    <option>Auto</option>
                                    <optgroup label="Square">
                                        <option>512x512</option>
                                        <option>1024x1024</option>
                                        <option>2048x2048</option>
                                    </optgroup>
                                    <optgroup label="Portrait">
                                        <option>768x1024</option>
                                        <option>1024x1536</option>
                                        <option>1536x2048</option>
                                    </optgroup>
                                    <optgroup label="Landscape">
                                        <option>1024x768</option>
                                        <option>1536x1024</option>
                                        <option>2048x1536</option>
                                    </optgroup>
                                </select>
                            </div>
                        </div>
                        <div style={controlGroupStyle}>
                            <label style={labelStyle}>Background</label>
                            <div style={inputWrapperStyle} className="input-hover">
                                <select
                                    style={selectStyle}
                                    value={background}
                                    onChange={(e) => setBackground(e.target.value)}
                                >
                                    <option>Auto (Recommended)</option>
                                    <option>Solid Color</option>
                                    <option>Transparent</option>
                                    <option>Minimal</option>
                                    <option>Scene</option>
                                </select>
                            </div>

                            {/* Conditional Color Picker for "Solid Color" */}
                            {background === 'Solid Color' && (
                                <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '10px' }} className="fade-in">
                                    <input
                                        type="color"
                                        value={solidColor}
                                        onChange={(e) => setSolidColor(e.target.value)}
                                        style={{
                                            border: 'none',
                                            width: '40px',
                                            height: '40px',
                                            cursor: 'pointer',
                                            backgroundColor: 'transparent',
                                            padding: 0
                                        }}
                                    />
                                    <span style={{ fontSize: '13px', color: '#666' }}>{solidColor}</span>
                                </div>
                            )}

                            {/* Conditional Note for "Transparent" */}
                            {background === 'Transparent' && (
                                <div style={{ marginTop: '4px', fontSize: '12px', color: '#d97706', display: 'flex', alignItems: 'center', gap: '4px' }} className="fade-in">
                                    <span>⚠️ Available in PNG / WebP only</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Generate Button */}
                    <button
                        style={{
                            ...generateButtonStyle,
                            opacity: isGenerating ? 0.7 : 1,
                            cursor: isGenerating ? 'wait' : 'pointer'
                        }}
                        className="hover-lift ripple input-hover"
                        onClick={handleGenerate}
                        disabled={isGenerating}
                    >
                        {isGenerating ? 'Generating...' : 'Generate Image'}
                    </button>
                </div>

                {/* Right Preview Panel */}
                <div style={previewPanelStyle} className="feature-preview-panel fade-in slide-up-delay chat-panel">
                    {isGenerating ? (
                        <div style={placeholderImageStyle} className="pulse-anim">
                            {/* Simple Loading Spinner */}
                            <div className="spinner" style={{ marginBottom: '15px' }}></div>
                            <style>{`
                                        .spinner {
                                            width: 40px;
                                            height: 40px;
                                            border: 4px solid #f3f3f3;
                                            border-top: 4px solid var(--primary-accent, #00c972);
                                            border-radius: 50%;
                                            animation: spin 1s linear infinite;
                                        }
                                        @keyframes spin {
                                            0% { transform: rotate(0deg); }
                                            100% { transform: rotate(360deg); }
                                        }
                                    `}</style>
                            <span style={{ color: '#aaa', marginTop: '10px' }}>Creating your masterpiece...</span>
                        </div>
                    ) : generatedImage ? (
                        <div className="fade-in" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px', position: 'relative' }}>

                            {/* Action Buttons */}
                            <div style={{
                                position: 'absolute',
                                top: '20px',
                                right: '20px',
                                display: 'flex',
                                gap: '10px',
                                zIndex: 20
                            }}>
                                <button
                                    onClick={() => {
                                        navigator.clipboard.writeText(generatedImage);
                                        alert('Link copied to clipboard!');
                                    }}
                                    style={{
                                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                        backdropFilter: 'blur(5px)',
                                        border: '1px solid rgba(0,0,0,0.05)',
                                        borderRadius: '10px',
                                        padding: '8px 12px',
                                        fontSize: '12px',
                                        fontWeight: '600',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        cursor: 'pointer',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                                        transition: 'all 0.2s ease',
                                    }}
                                    title="Copy Direct Link"
                                >
                                    <ImageIcon size={16} /> Link
                                </button>
                                <button
                                    onClick={handleDownload}
                                    style={{
                                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                        backdropFilter: 'blur(5px)',
                                        border: '1px solid rgba(0,0,0,0.05)',
                                        borderRadius: '10px',
                                        width: '40px',
                                        height: '40px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                                        transition: 'all 0.2s ease',
                                    }}
                                    title="Download"
                                >
                                    <Download size={20} color="#334155" />
                                </button>
                            </div>

                            {/* Universal Media Render */}
                            {generatedImage.match(/\.(mp4|webm|ogg|mov)(\?.*)?$/i) || generatedImage.includes('video') ? (
                                <video
                                    src={generatedImage}
                                    controls
                                    autoPlay
                                    muted
                                    loop
                                    referrerPolicy="no-referrer"
                                    crossOrigin="anonymous"
                                    style={{
                                        maxWidth: '100%',
                                        maxHeight: '100%',
                                        borderRadius: '12px',
                                        boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
                                    }}
                                />
                            ) : (
                                imageError ? (
                                    <div className="error-msg" style={{ color: '#ef4444', textAlign: 'center', padding: '10px' }}>
                                        <p>Failed to load image preview.</p>
                                        <a href={generatedImage} target="_blank" rel="noopener noreferrer" style={{ color: '#00c972', fontSize: '12px', textDecoration: 'underline', display: 'block', marginTop: '10px' }}>
                                            Open image in new tab ↗
                                        </a>
                                    </div>
                                ) : (
                                    <img
                                        key={generatedImage}
                                        src={generatedImage}
                                        alt="Generated"
                                        referrerPolicy="no-referrer"
                                        onError={() => setImageError(true)}
                                        style={{
                                            maxWidth: '100%',
                                            maxHeight: '100%',
                                            borderRadius: '12px',
                                            boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
                                        }}
                                    />
                                )
                            )}
                        </div>
                    ) : (
                        <div style={placeholderImageStyle} className="pulse-anim">
                            <ImageIcon size={48} color="#ddd" />
                            <span style={{ color: '#aaa', marginTop: '10px' }}>Generated image will appear here</span>
                        </div>
                    )}
                </div>
            </div >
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
                
                @media (max-width: 768px) {
                    .feature-preview-panel {
                        min-height: 400px;
                        width: 100%;
                        margin-top: 20px;
                    }
                }
                `}
            </style>
        </FeatureLayout >
    );
};

// Styles
const cardHeaderStyle = {
    backgroundColor: '#0f172a', // Dark navy
    borderRadius: '20px',
    padding: '28px',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    boxShadow: '0 10px 25px rgba(15, 23, 42, 0.2)',
    position: 'relative',
    overflow: 'hidden',
};

const headerIconCircleStyle = {
    width: '56px',
    height: '56px',
    borderRadius: '16px',
    backgroundColor: 'rgba(255,255,255,0.1)',
    backdropFilter: 'blur(10px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid rgba(255,255,255,0.2)',
};

const headerTitleStyle = {
    margin: 0,
    fontSize: '24px',
    fontWeight: '800',
    letterSpacing: '-0.5px',
};

const headerSubtitleStyle = {
    fontSize: '14px',
    color: '#cbd5e1',
    marginTop: '6px',
    fontWeight: '400',
};

const workspaceStyle = {
    display: 'flex',
    gap: '24px',
    flex: 1,
    minHeight: 0, // Prevent overflow issues
};

const controlsPanelStyle = {
    flex: '0 0 360px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
};

const previewPanelStyle = {
    flex: 1,
    backgroundColor: '#1e293b',
    borderRadius: '24px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    border: 'none',
    position: 'relative',
};

const controlGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
};

const labelStyle = {
    fontWeight: '700',
    fontSize: '13px',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginLeft: '4px',
};

const inputWrapperStyle = {
    backgroundColor: '#1e293b',
    borderRadius: '12px',
    padding: '14px 18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
    cursor: 'pointer',
    border: '1px solid rgba(255, 255, 255, 0.05)',
};

const selectStyle = {
    width: '100%',
    border: 'none',
    outline: 'none',
    fontSize: '15px',
    fontWeight: '600',
    backgroundColor: '#1e293b',
    cursor: 'pointer',
    color: 'white',
    appearance: 'none',
    backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpath d='m6 9 6 6 6-6'/%3e%3c/svg%3e")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 10px center',
    paddingRight: '30px',
};

const textareaStyle = {
    width: '100%',
    padding: '16px',
    borderRadius: '12px',
    border: 'none',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    resize: 'none',
    height: '100px',
    fontSize: '15px',
    fontFamily: 'inherit',
    outline: 'none',
    color: 'white',
    backgroundColor: '#0f172a',
};

const settingsGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginTop: '10px',
};

const inputValueStyle = {
    fontSize: '15px',
    color: 'white',
    fontWeight: '500',
};

const generateButtonStyle = {
    marginTop: 'auto',
    backgroundColor: '#3b00ff',
    color: 'white',
    border: 'none',
    borderRadius: '16px',
    padding: '18px',
    fontSize: '16px',
    fontWeight: '700',
    cursor: 'pointer',
    width: '100%',
    boxShadow: '0 10px 15px -3px rgba(59, 0, 255, 0.2)',
    letterSpacing: '0.5px',
};

const placeholderImageStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.6,
};

export default ImageGenerationPage;
