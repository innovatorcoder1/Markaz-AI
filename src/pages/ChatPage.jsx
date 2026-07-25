import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import FeatureLayout from '../components/FeatureLayout';
import SEO from '../components/SEO';
import SearchBar from '../components/SearchBar';
import VoiceAssistant from '../components/VoiceAssistant';
import { Plus, Copy, RotateCcw, Volume2, Check, Pencil } from 'lucide-react';

import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useChat } from '../context/ChatContext';
import { useAuth } from '../context/AuthContext';
import { runAI } from '../api/aiClient';
import logo from '../assets/arte analytics logo.png';

const ChatPage = () => {
    const { user, credits, setCredits, checkCredits, updatePlan } = useAuth();
    const { chats, currentChatId, addMessage, updateLastMessage, finalizeChat, createNewChat, saveChatTurn, setCurrentChatId } = useChat();
    const currentChat = chats.find(c => String(c.id) === String(currentChatId));
    const messages = currentChat ? currentChat.messages : [];

    const [aiConfig, setAiConfig] = useState(null);
    const [isTyping, setIsTyping] = useState(false);
    const [isVoiceAssistantOpen, setIsVoiceAssistantOpen] = useState(false);
    const [copiedId, setCopiedId] = useState(null);
    const [speakingId, setSpeakingId] = useState(null);
    const [editingIdx, setEditingIdx] = useState(null);
    const [editContent, setEditContent] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };

    useEffect(() => {
        const fetchConfig = async () => {
            try {
                const docRef = doc(db, "configs", "ai-models");
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setAiConfig(docSnap.data());
                }
            } catch (error) {
                console.error("Error fetching AI config:", error);
            }
        };
        fetchConfig();
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async (query, model, attachments = []) => {
        let activeChatId = currentChatId;

        // Ensure we have a chat session
        if (!activeChatId) {
            if (chats.length > 0) {
                activeChatId = chats[0].id;
                setCurrentChatId(activeChatId);
            } else {
                activeChatId = Date.now();
                createNewChat("Chat " + new Date().toLocaleTimeString(), activeChatId);
            }
        }

        console.log("Sending query:", query, "Model:", model, "Attachments:", attachments);

        // Check for audio recording
        const audioAttachment = attachments.find(a => a.type === 'audio');
        const otherAttachments = attachments.filter(a => a.type !== 'audio');

        // Add User Message
        const userMessage = {
            role: 'user',
            content: query,
            attachments: attachments.map(a => ({ name: a.name, type: a.type }))
        };
        addMessage(activeChatId, userMessage);
        setIsTyping(true);

        // Prepare AI Message placeholder
        const aiMessageId = Date.now();
        addMessage(activeChatId, { role: 'assistant', content: '', id: aiMessageId });

        try {
            let aiResponse;

            if (audioAttachment) {
                // Let runAI handle the FormData conversion to ensure model/prompt are included
                aiResponse = await runAI({
                    model: model || aiConfig?.activeModel || 'gpt-4o',
                    prompt: query,
                    input: audioAttachment.file, // Passed as 'input' to match n8n expectation
                    type: 'audio',
                    onCreditUpdate: setCredits,
                    onPlanUpdate: updatePlan,
                    endpoint: 'https://n8n.srv1196219.hstgr.cloud/webhook/voice'
                });
            } else {
                // Standard text/document path
                let payloadType = otherAttachments.some(a => a.type === 'file') ? 'document' : 'text';
                let finalAttachments = otherAttachments.length > 0 ? otherAttachments.map(a => a.name) : undefined;

                aiResponse = await runAI({
                    model: model || aiConfig?.activeModel || 'gpt-4o',
                    prompt: query,
                    query: query,
                    type: payloadType,
                    temperature: aiConfig?.temperature ?? 0.7,
                    attachments: finalAttachments,
                    onStream: (accumulated) => {
                        updateLastMessage(activeChatId, accumulated);
                    },
                    onCreditUpdate: setCredits,
                    onPlanUpdate: updatePlan
                });
            }

            console.log("AI Response:", aiResponse);

            // Extract final content (redundant update but ensures state is synced with final result)
            const finalContent = aiResponse.output || aiResponse.content || '';
            updateLastMessage(activeChatId, finalContent);

            // Trigger credit refresh immediately, don't wait for saveChatTurn
            checkCredits();

            await saveChatTurn(activeChatId, query, finalContent);

        } catch (error) {
            console.error('Fetch error:', error);
            updateLastMessage(activeChatId, `Error: ${error.message}`);
        } finally {
            setIsTyping(false);
        }
    };

    const handleCopy = (content, id) => {
        navigator.clipboard.writeText(content);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const handleRegenerate = (idx) => {
        // Find the user query that preceded this AI response
        for (let i = idx - 1; i >= 0; i--) {
            if (messages[i].role === 'user') {
                handleSendMessage(messages[i].content, aiConfig?.activeModel || 'gpt-4o');
                break;
            }
        }
    };

    const handleListen = (content, id) => {
        if (speakingId === id) {
            window.speechSynthesis.cancel();
            setSpeakingId(null);
            return;
        }

        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(content);
        utterance.onend = () => setSpeakingId(null);
        utterance.onerror = () => setSpeakingId(null);
        setSpeakingId(id);
        window.speechSynthesis.speak(utterance);
    };

    const handleEditQuery = (idx, content) => {
        setEditingIdx(idx);
        setEditContent(content);
    };

    const { truncateChat } = useChat();

    const handleSaveEdit = async (idx) => {
        if (editContent.trim() && editContent !== messages[idx].content) {
            // 1. Truncate conversation from this message index
            truncateChat(currentChatId, idx);
            setEditingIdx(null);

            // 2. Re-send the message (handleSendMessage adds the user message and triggers AI)
            // Wait a tiny bit for state to update
            setTimeout(() => {
                handleSendMessage(editContent, aiConfig?.activeModel || 'gpt-4o');
            }, 10);
        } else {
            setEditingIdx(null);
        }
    };

    return (
        <FeatureLayout disableScroll={true} disablePadding={true}>
            <SEO title="AI Chat" />
            <div style={mainChatStyle}>
                <div style={chatContentAreaStyle}>

                    {/* Stable welcome screen logic: show if there's no chat session OR if the current chat session exists but has zero messages AND we're not waiting for a response */}
                    {(!currentChatId || (messages.length === 0 && !isTyping)) ? (
                        <div style={welcomeScreenStyle}>
                            <div style={welcomeLogoContainerStyle} className="welcome-logo-container">
                                <img src={logo} alt="Arte Analytics Logo" style={welcomeLogoStyle} />
                            </div>
                            <h1 style={welcomeSentenceStyle}>What's in your mind, Ask me!</h1>
                        </div>
                    ) : (
                        <div style={{ ...messageListStyle, position: 'relative', zIndex: 1 }}>
                            {messages.map((msg, idx) => (
                                <div key={idx} style={msg.role === 'user' ? userMsgRowStyle : aiMsgRowStyle} className="message-row">
                                    <div style={{
                                        ...(msg.role === 'user' ? userBubbleStyle : aiBubbleStyle),
                                        position: 'relative',
                                        transition: 'all 0.3s ease'
                                    }}>
                                        {msg.role === 'assistant' ? (
                                            <>
                                                <div className="markdown-content">
                                                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                        {msg.content || (isTyping && idx === messages.length - 1 ? 'Thinking...' : '')}
                                                    </ReactMarkdown>
                                                </div>
                                                {msg.content && !isTyping && (
                                                    <div style={actionBarStyle}>
                                                        <button
                                                            onClick={() => handleCopy(msg.content, idx)}
                                                            style={actionButtonStyle}
                                                            title="Copy"
                                                        >
                                                            {copiedId === idx ? <Check size={14} color="#22c55e" /> : <Copy size={14} />}
                                                        </button>
                                                        <button
                                                            onClick={() => handleRegenerate(idx)}
                                                            style={actionButtonStyle}
                                                            title="Regenerate"
                                                        >
                                                            <RotateCcw size={14} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleListen(msg.content, idx)}
                                                            style={{
                                                                ...actionButtonStyle,
                                                                color: speakingId === idx ? 'var(--primary-accent)' : 'inherit'
                                                            }}
                                                            title="Listen"
                                                        >
                                                            <Volume2 size={14} fill={speakingId === idx ? "var(--primary-accent)" : "none"} />
                                                        </button>
                                                    </div>
                                                )}
                                            </>
                                        ) : (
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                {msg.attachments && msg.attachments.length > 0 && (
                                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                                                        {msg.attachments.map((att, i) => (
                                                            <div key={i} style={{
                                                                fontSize: '11px',
                                                                backgroundColor: '#e2e8f0',
                                                                padding: '2px 6px',
                                                                borderRadius: '4px',
                                                                color: '#475569'
                                                            }}>
                                                                📎 {att.name}
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                                {editingIdx === idx ? (
                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
                                                        <textarea
                                                            value={editContent}
                                                            onChange={(e) => setEditContent(e.target.value)}
                                                            style={editTextareaStyle}
                                                            autoFocus
                                                        />
                                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                                                            <button onClick={() => setEditingIdx(null)} style={editCancelButtonStyle}>Cancel</button>
                                                            <button onClick={() => handleSaveEdit(idx)} style={editSaveButtonStyle}>Save & Send</button>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <>
                                                        {msg.content}
                                                        <div className="user-query-actions" style={userQueryActionsStyle}>
                                                            <button
                                                                style={userActionButtonStyle}
                                                                onClick={() => handleCopy(msg.content, idx)}
                                                                className="user-action-btn"
                                                                title="Copy"
                                                            >
                                                                {copiedId === idx ? <Check size={12} color="var(--primary-accent)" /> : <Copy size={12} />}
                                                            </button>
                                                            <button
                                                                style={userActionButtonStyle}
                                                                onClick={() => handleEditQuery(idx, msg.content)}
                                                                className="user-action-btn"
                                                                title="Edit"
                                                            >
                                                                <Pencil size={12} />
                                                            </button>
                                                        </div>
                                                    </>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>
                    )}
                </div>
                <div style={searchBarContainerStyle}>
                    <SearchBar
                        onSendMessage={handleSendMessage}
                        onVoiceAssistantClick={() => setIsVoiceAssistantOpen(true)}
                    />
                </div>
            </div>

            <VoiceAssistant
                isOpen={isVoiceAssistantOpen}
                onClose={() => setIsVoiceAssistantOpen(false)}
            />
            {/* Removed local style overrides that conflicted with FeatureLayout */}
            <style>
                {`
                .markdown-content p { margin-bottom: 10px; }
                .markdown-content p:last-child { margin-bottom: 0; }
                .markdown-content pre { 
                    background: rgba(255, 255, 255, 0.05); 
                    padding: 12px; 
                    border-radius: 8px; 
                    overflow-x: auto; 
                    margin: 10px 0; 
                    border: 1px solid rgba(255, 255, 255, 0.1); 
                    color: #fff;
                }
                .markdown-content code { 
                    background: rgba(255, 255, 255, 0.1); 
                    padding: 2px 6px; 
                    border-radius: 4px; 
                    font-family: 'Courier New', Courier, monospace; 
                    font-size: 0.9em; 
                    color: var(--primary-accent);
                }
                .markdown-content ul, .markdown-content ol { margin-left: 24px; margin-bottom: 10px; }
                .markdown-content li { margin-bottom: 5px; }

                /* Fix Chat Area height */
                .chat-area-container {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                    width: 100%;
                }

                .user-query-actions {
                    position: absolute;
                    bottom: -22px;
                    right: 0;
                    display: flex;
                    gap: 5px;
                    background: var(--bg-secondary);
                    padding: 3px;
                    border-radius: 8px;
                    box-shadow: 0 4px 12px var(--shadow-color);
                    border: 1px solid var(--border-color);
                    opacity: 0;
                    transform: translateY(5px);
                    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
                    z-index: 10;
                }

                .message-row:hover .user-query-actions {
                    opacity: 1;
                    transform: translateY(0);
                }

                .user-action-btn:hover {
                    color: var(--primary-accent) !important;
                    background: rgba(255, 255, 255, 0.05);
                    transform: scale(1.1);
                }

                .welcome-logo-container {
                    animation: welcomeFloat 6s ease-in-out infinite, welcomePulse 4s ease-in-out infinite;
                    filter: drop-shadow(0 0 20px rgba(0, 201, 114, 0.2));
                }

                @keyframes welcomeFloat {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-20px); }
                }

                @keyframes welcomePulse {
                    0%, 100% { opacity: 0.9; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.02); }
                }

                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                `}
            </style>
        </FeatureLayout>
    );
};

// Styles
const mainChatStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    backgroundColor: 'transparent',
    height: '100%',
    overflow: 'hidden',
    width: '100%',
};

const chatContentAreaStyle = {
    flex: 1,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    padding: '10px 20px',
    scrollBehavior: 'smooth',
    width: '100%',
    minHeight: 0, // Critical for flex scrolling
    backgroundColor: 'var(--bg-main)',
};

const messageListStyle = {
    maxWidth: '850px',
    width: '100%',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    paddingBottom: '20px',
    flex: 1, // Allow messages to push content
};

const heroAreaStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100%', // Ensure vertically centered
};

const searchBarContainerStyle = {
    padding: '0 20px 30px 20px',
    background: 'linear-gradient(to top, var(--bg-main), transparent)',
    flexShrink: 0,
    width: '100%',
};

const welcomeScreenStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    textAlign: 'center',
    animation: 'fadeIn 1s ease-out forwards',
};

const welcomeLogoContainerStyle = {
    width: '120px',
    height: '120px',
    marginBottom: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
};

const welcomeLogoStyle = {
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain',
};

const welcomeSentenceStyle = {
    fontSize: '28px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    margin: '0',
    background: 'linear-gradient(135deg, var(--text-primary) 0%, var(--primary-accent) 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '-0.02em',
    maxWidth: '600px',
    lineHeight: '1.4',
};


const userMsgRowStyle = {
    display: 'flex',
    justifyContent: 'flex-end',
};

const aiMsgRowStyle = {
    display: 'flex',
    justifyContent: 'flex-start',
};

const userBubbleStyle = {
    backgroundColor: 'var(--primary-accent)',
    color: 'white',
    padding: '12px 18px',
    borderRadius: '20px 20px 4px 20px',
    maxWidth: '80%',
    fontSize: '15px',
    lineHeight: '1.5',
    boxShadow: '0 4px 12px var(--shadow-color)',
    border: '1px solid var(--border-color)',
};

const aiBubbleStyle = {
    backgroundColor: 'var(--bg-secondary)',
    color: 'var(--text-primary)',
    padding: '12px 18px',
    borderRadius: '12px',
    maxWidth: '100%',
    fontSize: '15px',
    lineHeight: '1.6',
    border: '1px solid var(--border-color)',
    boxShadow: '0 2px 8px var(--shadow-color)',
};

const actionBarStyle = {
    display: 'flex',
    gap: '12px',
    marginTop: '12px',
    paddingTop: '8px',
    borderTop: '1px solid var(--border-color)',
    opacity: 0.8,
};

const actionButtonStyle = {
    background: 'none',
    border: 'none',
    padding: '4px',
    cursor: 'pointer',
    color: 'var(--text-secondary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
    borderRadius: '4px',
    '&:hover': {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        color: 'var(--primary-accent)',
    }
};

const userQueryActionsStyle = {
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
};

const userActionButtonStyle = {
    background: 'transparent',
    border: 'none',
    color: 'rgba(255, 255, 255, 0.6)',
    cursor: 'pointer',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
    borderRadius: '4px'
};

const editTextareaStyle = {
    width: '100%',
    minHeight: '80px',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    border: '1px solid var(--primary-accent)',
    borderRadius: '12px',
    color: 'white',
    padding: '10px',
    fontSize: '14px',
    outline: 'none',
    resize: 'vertical',
    fontFamily: 'inherit'
};

const editSaveButtonStyle = {
    backgroundColor: 'var(--primary-accent)',
    color: 'white',
    border: 'none',
    borderRadius: '20px',
    padding: '6px 14px',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
};

const editCancelButtonStyle = {
    backgroundColor: 'transparent',
    color: 'var(--text-secondary)',
    border: '1px solid var(--border-color)',
    borderRadius: '20px',
    padding: '6px 14px',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
};

export default ChatPage;
