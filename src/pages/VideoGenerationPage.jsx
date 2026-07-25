import React, { useState } from 'react';
import FeatureLayout from '../components/FeatureLayout';
import SEO from '../components/SEO';
import { Video, Star, PlayCircle, Download, Link as LinkIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { runAI } from '../api/aiClient';

const VideoGenerationPage = () => {
    const { setCredits, checkCredits, updatePlan } = useAuth();
    const [model, setModel] = useState('Sora-2 Pro');
    const [prompt, setPrompt] = useState('');
    const [duration, setDuration] = useState('5');
    const [aspectRatio, setAspectRatio] = useState('Portrait');
    const [inputReference, setInputReference] = useState('None');

    // New state for generation
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedVideo, setGeneratedVideo] = useState(null);
    const [mediaError, setMediaError] = useState(false);

    const handleGenerate = async () => {
        if (!prompt.trim()) {
            alert('Please enter a prompt');
            return;
        }

        setIsGenerating(true);
        setGeneratedVideo(null);
        setMediaError(false);

        try {
            const result = await runAI({
                model: 'Sora-2 Standard',
                prompt: prompt,
                type: 'Video Generation',
                onCreditUpdate: setCredits,
                onPlanUpdate: updatePlan
            });

            console.log('Video Generation Response:', result);

            // Robust error detection (handles nested stringified JSON errors)
            const getInnerError = (obj) => {
                if (!obj) return null;
                if (obj.success === false || obj.error || obj.message === 'Insufficient credits') {
                    return obj.message || obj.error || 'Generation failed';
                }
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
                const creditsUpdate = result.credits_remaining ?? (typeof result.output === 'string' && result.output.includes('credits_remaining') ? JSON.parse(result.output).credits_remaining : undefined);
                if (creditsUpdate !== undefined) setCredits(creditsUpdate);
                alert(`Generation failed: ${backendError}`);
                return;
            }

            // Centralized robust URL extraction
            const deepExtractUrl = (obj) => {
                if (!obj) return null;
                if (obj.success === false || obj.message === 'Insufficient credits') return null;

                if (typeof obj === 'string') {
                    const trimmed = obj.trim().replace(/^["']|["']$/g, '');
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
                    const priorityKeys = ['avatar_url', 'avatar_video_url', 'video', 'videoUrl', 'url', 'output', 'content', 'data'];
                    for (const key of priorityKeys) {
                        const found = deepExtractUrl(obj[key]);
                        if (found) return found;
                    }
                    for (const key in obj) {
                        if (!priorityKeys.includes(key) && key !== 'message' && key !== 'error') {
                            const found = deepExtractUrl(obj[key]);
                            if (found) return found;
                        }
                    }
                }
                return null;
            };

            const videoUrl = deepExtractUrl(result);
            console.log('Final Parsed Video URL:', videoUrl);

            if (videoUrl) {
                setGeneratedVideo(videoUrl);

                // Re-sync credits
                checkCredits();
            } else {
                console.error('Could not extract video URL from response:', result);
                const msg = backendError || 'No playable URL was found in the response.';
                alert(`Video Generation Issue: ${msg}`);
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
            <SEO title="Video Generation" />

            {/* Dark Blue Header Card */}
            <div style={cardHeaderStyle} className="fade-in">
                <div style={headerIconCircleStyle}>
                    <Video size={28} color="white" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <h1 style={headerTitleStyle}>Video Generator</h1>
                        <div style={{ display: 'flex', gap: '4px' }}>
                            <Star size={16} fill="#FFD700" stroke="none" className="star-anim" />
                            <Star size={16} fill="#FFD700" stroke="none" className="star-anim" />
                            <Star size={16} fill="#FFD700" stroke="none" className="star-anim" />
                        </div>
                    </div>
                    <span style={headerSubtitleStyle}>Richly detailed, dynamic video generation</span>
                </div>
            </div>

            <div className="feature-workspace">
                {/* Left Control Panel */}
                <div style={controlsPanelStyle} className="feature-panel-left slide-up stagger-enter">

                    {/* Model Selector */}
                    <div style={controlGroupStyle}>
                        <label style={labelStyle}>Model</label>
                        <div style={inputWrapperStyle} className="input-hover">
                            <select
                                style={selectStyle}
                                value={model}
                                onChange={(e) => setModel(e.target.value)}
                            >
                                <optgroup label="ChatGPT" style={{ backgroundColor: '#0f172a' }}>
                                    <option style={{ backgroundColor: '#0f172a' }}>Sora-2 Pro</option>
                                    <option style={{ backgroundColor: '#0f172a' }}>Sora-2 Standard</option>
                                </optgroup>
                                <optgroup label="Google Gemini" style={{ backgroundColor: '#0f172a' }}>
                                    <option style={{ backgroundColor: '#0f172a' }}>Veo-3.1-generate-preview</option>
                                    <option style={{ backgroundColor: '#0f172a' }}>veo-3.0-generate-001</option>
                                    <option style={{ backgroundColor: '#0f172a' }}>veo-3.0-fast-generate-001</option>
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

                    {/* Duration */}
                    <div style={controlGroupStyle}>
                        <label style={labelStyle}>Duration</label>
                        <div style={inputWrapperStyle} className="input-hover">
                            <select
                                style={selectStyle}
                                value={duration}
                                onChange={(e) => setDuration(e.target.value)}
                            >
                                <option value="5" style={{ backgroundColor: '#0f172a' }}>5 seconds (Ultra Fast)</option>
                                <option value="10" style={{ backgroundColor: '#0f172a' }}>10 seconds (Short Clip)</option>
                                <option value="15" style={{ backgroundColor: '#0f172a' }}>15 seconds (Recommended)</option>
                                <option value="30" style={{ backgroundColor: '#0f172a' }}>30 seconds (Standard)</option>
                                <option value="60" style={{ backgroundColor: '#0f172a' }}>60 seconds (Long)</option>
                            </select>
                        </div>
                    </div>

                    {/* Aspect Ratio */}
                    <div style={controlGroupStyle}>
                        <label style={labelStyle}>Aspect Ratio</label>
                        <div style={inputWrapperStyle} className="input-hover">
                            <select
                                style={selectStyle}
                                value={aspectRatio}
                                onChange={(e) => setAspectRatio(e.target.value)}
                            >
                                <option value="Auto" style={{ backgroundColor: '#0f172a' }}>Auto (Recommended)</option>
                                <option value="Portrait" style={{ backgroundColor: '#0f172a' }}>9:16 – Vertical</option>
                                <option value="Square" style={{ backgroundColor: '#0f172a' }}>1:1 – Square</option>
                                <option value="Landscape" style={{ backgroundColor: '#0f172a' }}>16:9 – Landscape</option>
                                <option value="Social" style={{ backgroundColor: '#0f172a' }}>4:5 – Social Feed</option>
                                <option value="Cinematic" style={{ backgroundColor: '#0f172a' }}>21:9 – Cinematic</option>
                                <option value="Custom" style={{ backgroundColor: '#0f172a' }}>Custom</option>
                            </select>
                        </div>
                    </div>

                    {/* Input Reference */}
                    <div style={controlGroupStyle}>
                        <label style={labelStyle}>Input Reference</label>
                        <div style={inputWrapperStyle} className="input-hover">
                            <select
                                style={selectStyle}
                                value={inputReference}
                                onChange={(e) => setInputReference(e.target.value)}
                            >
                                <option style={{ backgroundColor: '#0f172a' }}>None</option>
                                <option style={{ backgroundColor: '#0f172a' }}>Image Reference</option>
                                <option style={{ backgroundColor: '#0f172a' }}>Video Reference</option>
                                <option style={{ backgroundColor: '#0f172a' }}>Style Reference</option>
                                <option style={{ backgroundColor: '#0f172a' }}>Character Reference</option>
                            </select>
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
                        {isGenerating ? 'Generating...' : 'Generate Video'}
                    </button>
                </div>

                {/* Right Preview Panel */}
                <div style={previewPanelStyle} className="feature-preview-panel slide-up-delay chat-panel">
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
                            <span style={{ color: '#aaa', marginTop: '10px' }}>Generating your video...</span>
                        </div>
                    ) : generatedVideo ? (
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
                                        navigator.clipboard.writeText(generatedVideo);
                                        alert('Link copied to clipboard!');
                                    }}
                                    className="hover-lift"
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
                                        color: '#0f172a'
                                    }}
                                    title="Copy Direct Link"
                                >
                                    <LinkIcon size={16} /> Link
                                </button>

                                <button
                                    onClick={async () => {
                                        try {
                                            const response = await fetch(generatedVideo);
                                            const blob = await response.blob();
                                            const url = window.URL.createObjectURL(blob);
                                            const a = document.createElement('a');
                                            a.style.display = 'none';
                                            a.href = url;
                                            a.download = `markaz-ai-video-${Date.now()}.mp4`;
                                            document.body.appendChild(a);
                                            a.click();
                                            window.URL.revokeObjectURL(url);
                                        } catch (error) {
                                            console.error('Download failed:', error);
                                            window.open(generatedVideo, '_blank');
                                        }
                                    }}
                                    className="hover-lift"
                                    style={{
                                        backgroundColor: '#00c972',
                                        color: 'white',
                                        backdropFilter: 'blur(5px)',
                                        border: 'none',
                                        borderRadius: '10px',
                                        padding: '8px 12px',
                                        fontSize: '12px',
                                        fontWeight: '600',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        cursor: 'pointer',
                                        boxShadow: '0 4px 12px rgba(0,201,114,0.2)',
                                        transition: 'all 0.2s ease',
                                    }}
                                    title="Download Video"
                                >
                                    <Download size={16} /> Download
                                </button>
                            </div>

                            {/* Universal Media Render */}
                            {mediaError ? (
                                <div className="error-msg" style={{ color: '#ef4444', textAlign: 'center', padding: '10px' }}>
                                    <p>Failed to load media preview.</p>
                                    <a href={generatedVideo} target="_blank" rel="noopener noreferrer" style={{ color: '#00c972', fontSize: '12px', textDecoration: 'underline', display: 'block', marginTop: '10px' }}>
                                        Open media in new tab ↗
                                    </a>
                                </div>
                            ) : generatedVideo.match(/\.(mp4|webm|ogg|mov|m4v)(\?.*)?$/i) || generatedVideo.includes('video') ? (
                                <video
                                    key={generatedVideo}
                                    src={generatedVideo}
                                    controls
                                    autoPlay
                                    muted
                                    playsInline
                                    preload="auto"
                                    loop
                                    referrerPolicy="no-referrer"
                                    onError={() => setMediaError(true)}
                                    style={{
                                        maxWidth: '100%',
                                        maxHeight: '100%',
                                        borderRadius: '12px',
                                        boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                                        backgroundColor: '#000'
                                    }}
                                />
                            ) : (
                                <img
                                    key={generatedVideo}
                                    src={generatedVideo}
                                    alt="Generated Media"
                                    referrerPolicy="no-referrer"
                                    onError={() => setMediaError(true)}
                                    style={{
                                        maxWidth: '100%',
                                        maxHeight: '100%',
                                        borderRadius: '12px',
                                        boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
                                    }}
                                />
                            )}
                        </div>
                    ) : (
                        <div style={{ ...placeholderImageStyle, width: '100%', height: '100%', position: 'relative' }} className="pulse-anim">
                            <PlayCircle size={64} color="#ddd" />
                            <span style={{ color: '#aaa', marginTop: '16px', fontSize: '16px' }}>Generated video will appear here</span>
                            {/* Placeholder Outline for Video */}
                            <div style={{
                                border: '2px none #e2e8f0',
                                borderRadius: '12px',
                                width: '80%',
                                height: '60%',
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                pointerEvents: 'none'
                            }}></div>
                        </div>
                    )}
                </div>
            </div>
            <style>
                {`
                @media (max-width: 768px) {
                    .feature-preview-panel {
                        min-height: 400px;
                        width: 100%;
                        margin-top: 20px;
                    }
                }
                `}
            </style>
        </FeatureLayout>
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
    minHeight: 0,
};

const controlsPanelStyle = {
    flex: '0 0 360px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    paddingBottom: '20px',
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
    border: '1px solid #334155',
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
    backgroundColor: '#1e293b', // Darker background for better visibility
    borderRadius: '12px',
    padding: '14px 18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    cursor: 'pointer',
    border: 'none',
};

const selectStyle = {
    width: '100%',
    border: 'none',
    outline: 'none',
    fontSize: '15px',
    fontWeight: '600',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    color: 'white',
    appearance: 'none', // Remove native arrow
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

export default VideoGenerationPage;
