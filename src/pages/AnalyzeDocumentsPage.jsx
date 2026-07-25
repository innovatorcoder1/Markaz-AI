import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import FeatureLayout from '../components/FeatureLayout';
import { FileSearch, Upload, FileText, CheckCircle, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { runAI } from '../api/aiClient';
import SEO from '../components/SEO';

const AnalyzeDocumentsPage = () => {
    const { setCredits, checkCredits, updatePlan } = useAuth();
    const [dragActive, setDragActive] = useState(false);
    const [files, setFiles] = useState([]);
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState(null);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            // simplified for demo: take first file
            setFiles([...files, ...Array.from(e.dataTransfer.files)]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            setFiles([...files, ...Array.from(e.target.files)]);
        }
    };

    const removeFile = (index) => {
        setFiles(files.filter((_, i) => i !== index));
    };

    const handleAnalyze = async () => {
        if (files.length === 0) return;
        setAnalyzing(true);
        setResult(null);

        try {
            // Using the central runAI client
            const result = await runAI({
                model: 'gemini-1.5-pro', // Default model for analysis
                prompt: 'Analyze this document',
                file: files[0], // Passed directly, runAI will convert to FormData
                onCreditUpdate: setCredits,
                onPlanUpdate: updatePlan,
                endpoint: 'https://n8n.srv1196219.hstgr.cloud/webhook/analyze-doc'
            });

            console.log('Analysis Response:', result);

            // Handle various response patterns
            let analysisText = result.output || result.content || '';

            if (Array.isArray(result) && result.length > 0) {
                analysisText = result[0].output || result[0].content || '';
            }

            setResult(analysisText);

            // Re-sync credits
            checkCredits();

        } catch (error) {
            console.error('Analysis failed:', error);
            setResult(`Analysis failed: ${error.message}`);
        } finally {
            setAnalyzing(false);
        }
    };

    return (
        <FeatureLayout>
            <SEO title="Analyze Documents" />

            {/* Header Card */}
            <div style={cardHeaderStyle} className="fade-in">
                <div style={headerIconCircleStyle}>
                    <FileSearch size={28} color="white" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <h1 style={headerTitleStyle}>Document Intelligence</h1>
                    <span style={headerSubtitleStyle}>Upload documents for instant deep analysis and insight extraction</span>
                </div>
            </div>

            <div className="feature-workspace">
                {/* Left Upload Panel */}
                <div className="feature-panel-left slide-up stagger-enter">

                    <div style={controlGroupStyle}>
                        <label style={labelStyle}>Upload Document</label>
                        <div
                            style={{
                                ...uploadBoxStyle,
                                borderColor: dragActive ? 'var(--primary-accent, #00c972)' : '#cbd5e1',
                                backgroundColor: dragActive ? '#f0fdf4' : 'white'
                            }}
                            className="input-hover"
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                        >
                            <input
                                type="file"
                                id="file-upload"
                                multiple
                                style={{ display: 'none' }}
                                onChange={handleChange}
                            />
                            <Upload size={32} color="#94a3b8" style={{ marginBottom: '12px' }} />
                            <p style={{ margin: 0, fontWeight: '600', color: '#334155' }}>Drag & Drop or Click to Upload</p>
                            <span style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>PDF, DOCX, TXT supported</span>
                            <label htmlFor="file-upload" style={uploadButtonStyle}>Browse Files</label>
                        </div>
                    </div>

                    {/* File List */}
                    {files.length > 0 && (
                        <div style={fileListStyle} className="fade-in">
                            {files.map((file, idx) => (
                                <div key={idx} style={fileItemStyle} className="file-item-hover">
                                    <FileText size={16} color="#475569" />
                                    <span style={fileNameStyle}>{file.name}</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <CheckCircle size={14} color="#00c972" />
                                        <button
                                            onClick={() => removeFile(idx)}
                                            style={removeButtonStyle}
                                            className="remove-btn"
                                            title="Remove file"
                                        >
                                            <X size={14} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    <button
                        style={{
                            ...analyzeButtonStyle,
                            opacity: files.length > 0 ? 1 : 0.6,
                            cursor: files.length > 0 ? 'pointer' : 'not-allowed'
                        }}
                        className="hover-lift ripple"
                        onClick={handleAnalyze}
                        disabled={files.length === 0}
                    >
                        {analyzing ? 'Analyzing...' : 'Analyze Document'}
                    </button>
                </div>

                {/* Right Results Panel */}
                <div style={previewPanelStyle} className="feature-preview-panel slide-up-delay chat-panel">
                    {analyzing ? (
                        <div style={placeholderImageStyle} className="pulse-anim">
                            <FileSearch size={48} color="var(--primary-accent, #00c972)" />
                            <span style={{ color: '#64748b', marginTop: '16px', fontWeight: '500' }}>Processing document content...</span>
                        </div>
                    ) : result ? (
                        <div style={resultContainerStyle} className="fade-in">
                            <h3 style={{ margin: '0 0 16px', color: '#000' }}>Analysis Report</h3>
                            <div className="markdown-body" style={{ color: '#000', lineHeight: '1.6', fontSize: '15px' }}>
                                <ReactMarkdown remarkPlugins={[remarkGfm]}>{result}</ReactMarkdown>
                            </div>
                        </div>
                    ) : (
                        <div style={placeholderImageStyle}>
                            <FileText size={64} color="#e2e8f0" />
                            <span style={{ color: '#94a3b8', marginTop: '16px' }}>Summary and insights will appear here</span>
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
                
                .input-hover { transition: all 0.3s; border: 2px dashed transparent; }
                .input-hover:hover { border-color: var(--primary-accent, #00c972); background-color: rgba(255, 255, 255, 0.05); }
                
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
                    margin-bottom: 16px !important;
                    font-weight: 700 !important;
                }
                .markdown-body p { margin-bottom: 16px !important; }
                .markdown-body ul, .markdown-body ol { margin-bottom: 16px !important; padding-left: 20px !important; }
                .markdown-body li { margin-bottom: 8px !important; }
                
                .file-item-hover { transition: all 0.2s ease; }
                .file-item-hover:hover { background-color: #262f3f !important; transform: translateX(4px); }
                .remove-btn { 
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    background: transparent; 
                    border: none; 
                    color: #94a3b8; 
                    cursor: pointer; 
                    padding: 4px; 
                    border-radius: 4px; 
                    transition: all 0.2s;
                }
                .remove-btn:hover { background-color: #f87171; color: white; }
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
const controlsPanelStyle = { flex: '0 0 360px', display: 'flex', flexDirection: 'column', gap: '24px', overflowY: 'auto', paddingRight: '4px' };
const previewPanelStyle = { flex: 1, backgroundColor: '#1e293b', borderRadius: '24px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', border: '1px solid #334155', position: 'relative' };
const controlGroupStyle = { display: 'flex', flexDirection: 'column', gap: '10px' };
const labelStyle = { fontWeight: '700', fontSize: '13px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px', marginLeft: '4px' };
const uploadBoxStyle = { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px 20px', borderRadius: '16px', border: '2px dashed #334155', cursor: 'pointer', transition: 'all 0.2s', backgroundColor: '#0f172a', color: '#cbd5e1' };
const uploadButtonStyle = { marginTop: '12px', padding: '8px 160px', backgroundColor: '#1e293b', color: '#3b82f6', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', border: 'none' };
const analyzeButtonStyle = { marginTop: 'auto', backgroundColor: '#00c972', color: 'white', border: 'none', borderRadius: '16px', padding: '18px', fontSize: '16px', fontWeight: '700', cursor: 'pointer', width: '100%', boxShadow: '0 10px 15px -3px rgba(0, 201, 114, 0.2)', letterSpacing: '0.5px', flexShrink: 0 };
const fileListStyle = { display: 'flex', flexDirection: 'column', gap: '8px', padding: '10px 0' };
const fileItemStyle = { display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 14px', backgroundColor: '#1e293b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', fontSize: '14px', color: 'white', position: 'relative' };
const fileNameStyle = { flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: '#cbd5e1', fontWeight: '500' };
const removeButtonStyle = { display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2px', cursor: 'pointer', transition: 'all 0.2s' };
const placeholderImageStyle = { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: 0.8 };
const resultContainerStyle = { width: '100%', height: '100%', padding: '40px', overflowY: 'auto', alignItems: 'flex-start', justifyContent: 'flex-start', display: 'flex', flexDirection: 'column', backgroundColor: 'white', color: 'black' };

export default AnalyzeDocumentsPage;
