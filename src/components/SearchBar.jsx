import React, { useState, useRef, useEffect } from 'react';
import { Paperclip, ChevronUp, Send, Mic, Phone, X, Square } from 'lucide-react';
import ModelSelector from './ModelSelector';

const SearchBar = ({ onSendMessage, showModelSelector = true, onVoiceAssistantClick, placeholder }) => {
    const [query, setQuery] = useState('');
    const [showAddFiles, setShowAddFiles] = useState(false);
    const [showModels, setShowModels] = useState(false);
    const [selectedModel, setSelectedModel] = useState('gpt-5.2');
    const [isFocused, setIsFocused] = useState(false);

    // Attachment State
    const [attachments, setAttachments] = useState([]); // [{ name, type, data }]
    const fileInputRef = useRef(null);
    const textareaRef = useRef(null);

    // Voice Recording State
    const [isRecording, setIsRecording] = useState(false);
    const [mediaRecorder, setMediaRecorder] = useState(null);
    const [audioChunks, setAudioChunks] = useState([]);

    const models = ['ChatGPT', 'Gemini', 'Grok', 'Claude', 'Perplexity'];

    const handleSend = () => {
        if (query.trim() || attachments.length > 0) {
            // Send exact model ID only for Claude models, otherwise force gpt-5.2
            const modelToSend = selectedModel.startsWith('claude-') ? selectedModel : 'gpt-5.2';
            onSendMessage(query, modelToSend, attachments);
            setQuery('');
            setAttachments([]); // Clear attachments after sending

            // Reset height
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto';
            }
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault(); // Prevent default new line
            handleSend();
        }
    };

    const handleInput = (e) => {
        setQuery(e.target.value);
        // Auto-resize
        e.target.style.height = 'auto';
        e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`;
    };

    // File Handling
    const onFileChange = (e) => {
        const files = Array.from(e.target.files);
        const newAttachments = files.map(file => ({
            name: file.name,
            type: 'file',
            file: file,
            preview: URL.createObjectURL(file)
        }));
        setAttachments(prev => [...prev, ...newAttachments]);
        e.target.value = ''; // Reset input
    };

    const removeAttachment = (index) => {
        setAttachments(prev => prev.filter((_, i) => i !== index));
    };

    // Voice Recording Handling
    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const recorder = new MediaRecorder(stream);
            const chunks = [];

            recorder.ondataavailable = (e) => {
                if (e.data.size > 0) chunks.push(e.data);
            };

            recorder.onstop = () => {
                const audioFile = new File(chunks, 'recording.webm', { type: 'audio/webm' });
                const audioUrl = URL.createObjectURL(audioFile);
                setAttachments(prev => [...prev, {
                    name: `Voice Recording ${new Date().toLocaleTimeString()}`,
                    type: 'audio',
                    file: audioFile,
                    preview: audioUrl
                }]);
                setAudioChunks([]);
                stream.getTracks().forEach(track => track.stop());
            };

            recorder.start();
            setMediaRecorder(recorder);
            setIsRecording(true);
        } catch (err) {
            console.error("Error accessing microphone:", err);
            alert("Microphone access denied or not available.");
        }
    };

    const stopRecording = () => {
        if (mediaRecorder && isRecording) {
            mediaRecorder.stop();
            setIsRecording(false);
        }
    };

    return (
        <div style={containerStyle}>
            {/* Attachment Previews (Moved Above) */}
            {attachments.length > 0 && (
                <div style={attachmentContainerStyle}>
                    {attachments.map((att, idx) => (
                        <div key={idx} style={attachmentItemStyle} className="attachment-chip">
                            <span style={attachmentNameStyle}>{att.name}</span>
                            <button
                                onClick={() => removeAttachment(idx)}
                                style={removeButtonStyle}
                                className="remove-att-btn"
                            >
                                <X size={12} />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <div
                className="sb-input-wrapper"
                style={{
                    ...inputWrapperStyle,
                    borderColor: isFocused ? 'var(--primary-accent)' : '#ddd',
                    boxShadow: isFocused ? '0 4px 20px rgba(21, 167, 224, 0.15)' : '0 2px 10px rgba(0,0,0,0.1)'
                }}
            >

                <div className="sb-inner-container" style={{ display: 'flex', alignItems: 'center', width: '100%', gap: '8px' }}>
                    {/* Attachment Section */}
                    <div className="sb-action-group" style={actionGroupStyle}>
                        <div style={{ position: 'relative' }}>
                            <button
                                onClick={() => fileInputRef.current.click()}
                                onMouseEnter={() => setShowAddFiles(true)}
                                onMouseLeave={() => setShowAddFiles(false)}
                                style={iconButtonStyle}
                                title="Attachments"
                                className="sb-icon-btn"
                            >
                                <Paperclip size={20} />
                            </button>
                            <input
                                type="file"
                                ref={fileInputRef}
                                style={{ display: 'none' }}
                                multiple
                                onChange={onFileChange}
                            />
                            {showAddFiles && (
                                <div style={tooltipStyle}>
                                    Add Files
                                </div>
                            )}
                        </div>

                        {/* Model Dropdown (Above) */}
                        <div className="sb-model-selector-container" style={{ position: 'relative' }}>
                            {showModelSelector && (
                                <ModelSelector
                                    selectedModelId={selectedModel}
                                    onSelect={(id) => {
                                        setSelectedModel(id);
                                        setShowModels(false);
                                    }}
                                    position="top"
                                />
                            )}
                        </div>
                    </div>

                    <textarea
                        ref={textareaRef}
                        placeholder={isRecording ? "Recording..." : (placeholder || "Ask anything...")}
                        style={inputStyle}
                        value={query}
                        onChange={handleInput}
                        onKeyDown={handleKeyDown}
                        disabled={isRecording}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        rows={1}
                    />

                    <div className="sb-right-actions" style={rightActionGroupStyle}>
                        <button
                            style={{
                                ...rightIconButtonStyle,
                                color: isRecording ? '#ff4d4d' : '#666'
                            }}
                            title={isRecording ? "Stop Recording" : "Voice Input"}
                            onClick={isRecording ? stopRecording : startRecording}
                            className="sb-icon-btn"
                        >
                            {isRecording ? <Square size={18} fill="#ff4d4d" /> : <Mic size={18} />}
                        </button>
                        <button
                            style={rightIconButtonStyle}
                            title="Start Call"
                            className="sb-icon-btn sb-phone-btn"
                            onClick={onVoiceAssistantClick}
                        >
                            <Phone size={18} color="#666" />
                        </button>
                        <button
                            style={sendButtonStyle}
                            title="Send Message"
                            onClick={handleSend}
                            className="sb-send-btn"
                        >
                            <Send size={18} color="white" />
                        </button>
                    </div>
                </div>
            </div>

            <style>
                {`
                .sb-icon-btn {
                    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
                    color: #94a3b8 !important;
                }
                .sb-icon-btn:hover {
                    background-color: rgba(255, 255, 255, 0.05) !important;
                    transform: scale(1.1);
                    color: var(--primary-accent) !important;
                }
                .sb-icon-btn:active {
                    transform: scale(0.95);
                }

                /* Add hover effect specific to phone button if needed, or rely on sb-icon-btn */
                .sb-phone-btn:hover {
                    color: var(--primary-accent) !important;
                    background-color: rgba(255, 255, 255, 0.05) !important;
                }

                .sb-model-btn {
                    transition: all 0.2s ease;
                }
                .sb-model-btn:hover {
                    background-color: rgba(255, 255, 255, 0.08) !important;
                    transform: translateY(-1px);
                    color: var(--primary-accent) !important;
                }

                .sb-send-btn {
                    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }
                .sb-send-btn:hover {
                    transform: scale(1.1) rotate(-10deg);
                    box-shadow: 0 4px 15px rgba(0, 201, 114, 0.4);
                    filter: brightness(1.1);
                }
                .sb-send-btn:active {
                    transform: scale(0.9);
                }

                .attachment-chip {
                    transition: all 0.2s ease;
                }
                .attachment-chip:hover {
                    background-color: rgba(255, 255, 255, 0.1) !important;
                    transform: translateY(-1px);
                }

                .remove-att-btn {
                    transition: all 0.2s ease;
                }
                .remove-att-btn:hover {
                    background-color: rgba(255, 255, 255, 0.1) !important;
                    color: #ef4444 !important;
                }

                .dropdown-item {
                    transition: all 0.2s ease;
                }
                .dropdown-item:hover {
                    background-color: rgba(255, 255, 255, 0.05) !important;
                    padding-left: 16px !important;
                    color: var(--primary-accent);
                }

                @media (max-width: 600px) {
                    .sb-input-wrapper {
                        padding: 6px 8px !important; /* Reduced padding */
                        gap: 4px !important;
                        border-radius: 20px !important;
                    }
                    .sb-inner-container {
                        gap: 4px !important;
                    }
                    .sb-action-group {
                        padding-right: 4px !important;
                        gap: 2px !important;
                    }
                    .sb-right-actions {
                        gap: 4px !important; /* increased gap slightly from 2px for better touch targets */
                    }
                    .sb-icon-btn {
                        padding: 6px !important; /* restored padding for touch */
                    }
                    .sb-icon-btn svg {
                        width: 18px !important;
                        height: 18px !important;
                    }
                    .sb-send-btn {
                        width: 34px !important;
                        height: 34px !important;
                    }
                    .sb-send-btn svg {
                        width: 16px !important;
                        height: 16px !important;
                    }
                    input[type="text"] {
                        font-size: 14px !important;
                        padding: 4px !important;
                        min-width: 50px; /* Ensure input doesn't collapse to zero */
                    }
                    .sb-model-selector-container button {
                        padding: 4px 6px !important;
                        gap: 4px !important;
                    }
                    .sb-model-selector-container span {
                        font-size: 11px !important;
                        max-width: 50px !important; /* Slightly smaller max-width */
                        white-space: nowrap !important;
                        overflow: hidden !important;
                        text-overflow: ellipsis !important;
                    }
                    /* Removed sb-phone-btn display:none to show calling button */
                }
                `}
            </style>
        </div>
    );
};

const attachmentContainerStyle = {
    width: '100%',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    padding: '8px 4px',
    borderBottom: '1px solid #1e293b',
    marginBottom: '4px',
};

const attachmentItemStyle = {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'var(--bg-tertiary)',
    padding: '4px 10px',
    borderRadius: '12px',
    gap: '6px',
    fontSize: '12px',
    color: 'var(--text-primary)',
    border: '1px solid var(--border-color)',
};

const attachmentNameStyle = {
    maxWidth: '120px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
};

const removeButtonStyle = {
    background: 'none',
    border: 'none',
    padding: '2px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    color: '#64748b',
    borderRadius: '50%',
    '&:hover': {
        backgroundColor: '#e2e8f0',
    }
};

const containerStyle = {
    width: '100%',
    maxWidth: '850px',
    margin: '20px auto',
    padding: '0 20px',
};

const inputWrapperStyle = {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'var(--bg-input)',
    borderRadius: '30px',
    padding: '8px 16px',
    boxShadow: '0 8px 32px var(--shadow-color)',
    border: 'none',
    gap: '12px',
};

const actionGroupStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    borderRight: '1px solid var(--border-color)',
    paddingRight: '8px',
};

const rightActionGroupStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
};

const iconButtonStyle = {
    background: 'none',
    border: 'none',
    padding: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#94a3b8',
    borderRadius: '50%',
    cursor: 'pointer',
};

const rightIconButtonStyle = {
    background: 'none',
    border: 'none',
    padding: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
    cursor: 'pointer',
};

const modelSelectorStyle = {
    background: '#0f172a',
    border: 'none',
    borderRadius: '20px',
    padding: '4px 12px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: '#cbd5e1',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: '500',
};

const inputStyle = {
    flex: 1,
    border: 'none',
    outline: 'none',
    fontSize: '15px',
    padding: '8px',
    backgroundColor: 'transparent',
    color: 'var(--text-primary)',
    resize: 'none',
    overflowY: 'hidden', // Hidden by default, auto-expand logic handles it
    fontFamily: 'inherit',
    lineHeight: '1.5',
    maxHeight: '200px',
};

const sendButtonStyle = {
    backgroundColor: 'var(--primary-accent)',
    width: '36px',
    height: '36px',
    border: 'none',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
};

const tooltipStyle = {
    position: 'absolute',
    bottom: '45px',
    left: '0',
    backgroundColor: '#333',
    color: 'white',
    padding: '4px 10px',
    borderRadius: '4px',
    fontSize: '11px',
    whiteSpace: 'nowrap',
    zIndex: 100,
};

const dropdownStyle = {
    position: 'absolute',
    bottom: '45px',
    left: '0',
    backgroundColor: '#0f172a',
    border: 'none',
    borderRadius: '12px',
    boxShadow: '0 -8px 32px rgba(0,0,0,0.4)',
    width: '160px',
    zIndex: 100,
    overflow: 'hidden',
};

const dropdownItemStyle = {
    padding: '10px 16px',
    fontSize: '13px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    color: '#cbd5e1',
};

export default SearchBar;
