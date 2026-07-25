import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import FeatureLayout from '../components/FeatureLayout';
import SEO from '../components/SEO';
import SearchBar from '../components/SearchBar';
import ModelSelector from '../components/ModelSelector';
import { useAuth } from '../context/AuthContext';
import { runAI } from '../api/aiClient';
import {
    Copy,
    RotateCcw,
    ThumbsUp,
    ThumbsDown,
    Check,
    Sparkles,
    Trophy,
    Pencil
} from 'lucide-react';

const ChatArenaPage = () => {
    const { setCredits, checkCredits, updatePlan } = useAuth();
    // Shared input state
    const [messagesLeft, setMessagesLeft] = useState([]);
    const [messagesRight, setMessagesRight] = useState([]);
    const [modelLeft, setModelLeft] = useState('gpt-3.5-turbo');
    const [modelRight, setModelRight] = useState('gemini-1.5-flash');
    const [isTypingLeft, setIsTypingLeft] = useState(false);
    const [isTypingRight, setIsTypingRight] = useState(false);
    const [aiConfig, setAiConfig] = useState(null);
    const [copiedId, setCopiedId] = useState(null);
    const [betterResponseSide, setBetterResponseSide] = useState(null); // 'left' or 'right'
    const [ratings, setRatings] = useState({}); // { messageId: 'like' | 'dislike' }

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
    }, []);

    const handleSendMessage = async (query, _, attachments = []) => {
        const leftSelectedModel = modelLeft.startsWith('claude-') ? modelLeft : 'gpt-5.2';
        const rightSelectedModel = modelRight.startsWith('claude-') ? modelRight : 'gpt-5.2';

        // Send to BOTH panels
        await Promise.all([
            sendMessageToPanel(query, leftSelectedModel, attachments, setMessagesLeft, setIsTypingLeft),
            sendMessageToPanel(query, rightSelectedModel, attachments, setMessagesRight, setIsTypingRight)
        ]);
    };

    const sendMessageToPanel = async (query, model, attachments, setMessages, setIsTyping) => {
        const userMessage = {
            role: 'user',
            content: query,
            attachments: attachments.map(a => ({ name: a.name, type: a.type }))
        };
        setMessages(prev => [...prev, userMessage]);
        setIsTyping(true);

        const aiMessageId = Date.now() + Math.random(); // Ensure unique ID
        setMessages(prev => [...prev, { role: 'assistant', content: '', id: aiMessageId }]);

        try {
            // Using the central runAI client
            const result = await runAI({
                model: model,
                prompt: query,
                query: query,
                type: attachments.some(a => a.type === 'file') ? 'document' : 'text',
                temperature: aiConfig?.temperature ?? 0.7,
                attachments: attachments.length > 0 ? attachments.map(a => a.name) : undefined,
                onStream: (accumulated) => {
                    setMessages(prev => prev.map(msg =>
                        msg.id === aiMessageId ? { ...msg, content: accumulated } : msg
                    ));
                },
                onCreditUpdate: setCredits,
                onPlanUpdate: updatePlan
            });

            console.log(`Arena Response (${model}):`, result);

            // Extract final content to ensure consistency
            const finalContent = result.output || result.content || '';

            setMessages(prev => prev.map(msg =>
                msg.id === aiMessageId ? { ...msg, content: finalContent } : msg
            ));

            // Re-sync credits from webhook
            checkCredits();

        } catch (error) {
            console.error(`Arena failed for ${model}:`, error);
            setMessages(prev => prev.map(msg =>
                msg.id === aiMessageId ? { ...msg, content: `Error: ${error.message}` } : msg
            ));
        } finally {
            setIsTyping(false);
        }
    };

    const handleCopy = (text, id) => {
        navigator.clipboard.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const handleRating = (id, type) => {
        setRatings(prev => ({
            ...prev,
            [id]: prev[id] === type ? null : type
        }));
    };

    const handleRegenerateSide = async (side) => {
        const messages = side === 'left' ? messagesLeft : messagesRight;
        const setMessages = side === 'left' ? setMessagesLeft : setMessagesRight;
        const setIsTyping = side === 'left' ? setIsTypingLeft : setIsTypingRight;
        const model = side === 'left' ? modelLeft : modelRight;

        // Find last user message
        const lastUserMsg = [...messages].reverse().find(m => m.role === 'user');
        if (!lastUserMsg) return;

        // Find last assistant message ID
        const lastAssistantMsg = [...messages].reverse().find(m => m.role === 'assistant');
        if (!lastAssistantMsg) return;

        // Remove last assistant message
        setMessages(prev => prev.filter(msg => msg.id !== lastAssistantMsg.id));

        const selectedModel = model.startsWith('claude-') ? model : 'gpt-5.2';
        await sendMessageToPanel(lastUserMsg.content, selectedModel, [], setMessages, setIsTyping);
    };

    const handleBetterResponse = (side) => {
        setBetterResponseSide(prev => prev === side ? null : side);
    };

    const handleEditUserMessage = (side, index, newContent) => {
        // Find the side messages
        const messages = side === 'left' ? messagesLeft : messagesRight;
        const setMessages = side === 'left' ? setMessagesLeft : setMessagesRight;
        const otherSetMessages = side === 'left' ? setMessagesRight : setMessagesLeft;

        // Truncate both sides from this message index
        const updatedMessages = messages.slice(0, index);
        setMessages(updatedMessages);

        // For simplicity in Arena, we re-trigger BOTH sides with the new content
        // This maintains the "comparison" nature of the arena
        const otherMessages = (side === 'left' ? messagesRight : messagesLeft).slice(0, index);
        otherSetMessages(otherMessages);

        handleSendMessage(newContent, null, []); // Re-send with new content
    };

    return (
        <FeatureLayout disableScroll={true} disablePadding={true}>
            <SEO title="Chat Arena" />
            <div style={mainChatStyle}>
                <div className="feature-workspace" style={{ gap: '8px', padding: '10px' }}>
                    {/* Left Panel */}
                    <div style={chatPanelStyle} className="chat-panel">

                        <div style={modelHeaderStyle} className="model-header">
                            <div style={{ flex: 1 }}>
                                <ModelSelector selectedModelId={modelLeft} onSelect={setModelLeft} position="bottom" />
                            </div>
                        </div>
                        <div style={messagesAreaStyle}>
                            {messagesLeft.map((msg, i) => (
                                <MessageBubble
                                    key={i}
                                    msg={msg}
                                    onCopy={handleCopy}
                                    copiedId={copiedId}
                                    onRating={handleRating}
                                    rating={ratings[msg.id]}
                                    onRegenerate={handleRegenerateSide}
                                    onBetterResponse={handleBetterResponse}
                                    isBetter={betterResponseSide === 'left' && msg.role === 'assistant' && i === messagesLeft.length - 1}
                                    side="left"
                                    onEdit={(newContent) => handleEditUserMessage('left', i, newContent)}
                                    index={i}
                                />
                            ))}
                            {isTypingLeft && <div style={typingIndicatorStyle}>Thinking...</div>}
                        </div>
                    </div>

                    {/* Right Panel */}
                    <div style={chatPanelStyle} className="chat-panel">

                        <div style={modelHeaderStyle} className="model-header">
                            <div style={{ flex: 1 }}>
                                <ModelSelector selectedModelId={modelRight} onSelect={setModelRight} position="bottom" subMenuDirection="left" />
                            </div>
                        </div>
                        <div style={messagesAreaStyle}>
                            {messagesRight.map((msg, i) => (
                                <MessageBubble
                                    key={i}
                                    msg={msg}
                                    onCopy={handleCopy}
                                    copiedId={copiedId}
                                    onRating={handleRating}
                                    rating={ratings[msg.id]}
                                    onRegenerate={handleRegenerateSide}
                                    onBetterResponse={handleBetterResponse}
                                    isBetter={betterResponseSide === 'right' && msg.role === 'assistant' && i === messagesRight.length - 1}
                                    side="right"
                                    onEdit={(newContent) => handleEditUserMessage('right', i, newContent)}
                                    index={i}
                                />
                            ))}
                            {isTypingRight && <div style={typingIndicatorStyle}>Thinking...</div>}
                        </div>
                    </div>
                </div>

                <div style={searchBarContainerStyle}>
                    <SearchBar onSendMessage={handleSendMessage} showModelSelector={false} />
                </div>
            </div>
            <style>
                {`
                .chat-panel {
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                }
                .chat-panel:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 30px rgba(0,0,0,0.12) !important;
                    border-color: var(--primary-accent) !important;
                }
                .model-header {
                    transition: background-color 0.3s ease;
                }
                .chat-panel:hover .model-header {
                    background-color: #1e293b;
                }
                
                select option {
                    background-color: #0f172a !important;
                    color: #00c972 !important;
                    padding: 10px;
                }

                .better-btn {
                    transition: all 0.3s ease;
                    transform-origin: center;
                }
                .better-btn:hover {
                    transform: scale(1.05);
                    box-shadow: 0 0 15px rgba(0, 201, 114, 0.4);
                }
                .better-btn:active {
                    transform: scale(0.95);
                }

                .better-response-card {
                    animation: glowPulse 2s infinite alternate;
                }

                @keyframes glowPulse {
                    from { box-shadow: 0 0 10px rgba(0, 201, 114, 0.2); }
                    to { box-shadow: 0 0 25px rgba(0, 201, 114, 0.5); }
                }

                .user-actions {
                    opacity: 0;
                    transform: translateY(5px);
                    transition: all 0.2s ease;
                }
                .message-row:hover .user-actions {
                    opacity: 1;
                    transform: translateY(0);
                }
                .user-action-btn:hover {
                    background: rgba(255, 255, 255, 0.1) !important;
                    color: var(--primary-accent) !important;
                    transform: scale(1.1);
                }
                
                `}
            </style>
        </FeatureLayout>
    );
};

const MessageBubble = ({
    msg,
    onCopy,
    copiedId,
    onRating,
    rating,
    onRegenerate,
    onBetterResponse,
    isBetter,
    side,
    onEdit,
    index
}) => {
    const isAssistant = msg.role === 'assistant';
    const [isEditing, setIsEditing] = useState(false);
    const [editContent, setEditContent] = useState(msg.content);

    const handleSaveEdit = () => {
        if (editContent.trim() && editContent !== msg.content) {
            onEdit(editContent);
        }
        setIsEditing(false);
    };

    return (
        <div style={msg.role === 'user' ? userMsgRowStyle : aiMsgRowStyle} className="message-row">
            <div style={{
                ...(msg.role === 'user' ? userBubbleStyle : aiBubbleStyle),
                border: isBetter ? '2px solid var(--primary-accent)' : 'none',
                boxShadow: isBetter ? '0 0 20px rgba(0, 201, 114, 0.3)' : 'none',
                transition: 'all 0.3s ease',
                position: 'relative',
                padding: isAssistant ? '12px' : userBubbleStyle.padding,
                backgroundColor: isAssistant ? 'rgba(30, 41, 59, 0.5)' : userMsgRowStyle.backgroundColor
            }} className={isBetter ? "better-response-card" : ""}>
                {isAssistant && isBetter && (
                    <div style={betterBadgeStyle}>
                        <Trophy size={10} color="white" />
                        <span>BETTER</span>
                    </div>
                )}

                {isAssistant ? (
                    <div className="markdown-content" style={{ fontSize: '13px' }}>
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                    </div>
                ) : (
                    <div style={{ fontSize: '13px', position: 'relative' }}>
                        {isEditing ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <textarea
                                    value={editContent}
                                    onChange={(e) => setEditContent(e.target.value)}
                                    style={editInputStyle}
                                    autoFocus
                                />
                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '5px' }}>
                                    <button onClick={() => setIsEditing(false)} style={editCancelButtonStyle}>Cancel</button>
                                    <button onClick={handleSaveEdit} style={editSaveButtonStyle}>Save & Send</button>
                                </div>
                            </div>
                        ) : (
                            <>
                                {msg.content}
                                <div className="user-actions" style={userActionsStyle}>
                                    <button
                                        style={userActionIconStyle}
                                        onClick={() => onCopy(msg.content, msg.id || index)}
                                        title="Copy"
                                    >
                                        {copiedId === (msg.id || index) ? <Check size={12} color="var(--primary-accent)" /> : <Copy size={12} />}
                                    </button>
                                    <button
                                        style={userActionIconStyle}
                                        onClick={() => setIsEditing(true)}
                                        title="Edit"
                                    >
                                        <Pencil size={12} />
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                )}

                {isAssistant && (
                    <div style={actionBarContainerStyle}>
                        <div style={actionBarStyle}>
                            <button
                                style={actionIconStyle}
                                onClick={() => onCopy(msg.content, msg.id)}
                                title="Copy"
                            >
                                {copiedId === msg.id ? <Check size={14} color="var(--primary-accent)" /> : <Copy size={14} />}
                            </button>
                            <button
                                style={{ ...actionIconStyle, color: rating === 'like' ? 'var(--primary-accent)' : 'inherit' }}
                                onClick={() => onRating(msg.id, 'like')}
                                title="Like"
                            >
                                <ThumbsUp size={14} />
                            </button>
                            <button
                                style={{ ...actionIconStyle, color: rating === 'dislike' ? '#ef4444' : 'inherit' }}
                                onClick={() => onRating(msg.id, 'dislike')}
                                title="Dislike"
                            >
                                <ThumbsDown size={14} />
                            </button>
                            <button
                                style={actionIconStyle}
                                onClick={() => onRegenerate(side)}
                                title="Regenerate"
                            >
                                <RotateCcw size={14} />
                            </button>
                        </div>

                        <button
                            style={{
                                ...betterBtnStyle,
                                backgroundColor: isBetter ? 'var(--primary-accent)' : 'transparent',
                                color: isBetter ? 'white' : 'var(--primary-accent)',
                                borderColor: 'var(--primary-accent)'
                            }}
                            className="better-btn"
                            onClick={() => onBetterResponse(side)}
                        >
                            <Sparkles size={12} />
                            <span>Better Response</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

// Styles
const pageStyle = { display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', overflow: 'hidden', backgroundColor: 'transparent', position: 'relative' };
const contentStyle = { display: 'flex', flex: 1, overflow: 'hidden', position: 'relative', zIndex: 1, height: '100%' };
const mainChatStyle = { flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', backgroundColor: 'transparent', zIndex: 1, overflow: 'hidden', height: '100%' }; // Transparent for particles
const arenaContainerStyle = { flex: 1, display: 'flex', gap: '8px', padding: '15px' };
const chatPanelStyle = { flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#1e293b', borderRadius: '12px', border: 'none', boxShadow: '0 8px 32px rgba(0,0,0,0.3)', position: 'relative' };
const modelHeaderStyle = { padding: '12px 15px', borderBottom: 'none', display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#0f172a', position: 'relative', zIndex: 10 };
const modelSelectStyle = { border: 'none', background: 'transparent', fontWeight: '600', fontSize: '14px', outline: 'none', cursor: 'pointer', color: 'white' };
const messagesAreaStyle = { flex: 1, overflowY: 'auto', padding: '15px', display: 'flex', flexDirection: 'column', gap: '15px', position: 'relative', zIndex: 1 };
const searchBarContainerStyle = { paddingBottom: '30px', background: 'linear-gradient(to top, #0f172a, transparent)', flexShrink: 0 };
const userMsgRowStyle = { display: 'flex', justifyContent: 'flex-end' };
const aiMsgRowStyle = { display: 'flex', justifyContent: 'flex-start' };
const userBubbleStyle = { backgroundColor: '#0f172a', color: 'white', padding: '10px 16px', borderRadius: '15px 15px 2px 15px', maxWidth: '85%', lineHeight: '1.4', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' };
const aiBubbleStyle = { backgroundColor: 'transparent', color: '#e2e8f0', padding: '0', maxWidth: '100%', lineHeight: '1.5', width: '100%' };
const typingIndicatorStyle = { fontSize: '12px', color: '#888', fontStyle: 'italic', marginTop: '5px' };

const actionBarContainerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '10px',
    paddingTop: '8px',
    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
    gap: '8px',
    flexWrap: 'wrap'
};

const actionBarStyle = {
    display: 'flex',
    gap: '10px',
    alignItems: 'center'
};

const actionIconStyle = {
    background: 'rgba(255, 255, 255, 0.05)',
    border: 'none',
    color: '#94a3b8',
    cursor: 'pointer',
    padding: '6px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
    outline: 'none'
};

const betterBtnStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    padding: '4px 10px',
    borderRadius: '16px',
    border: '1px solid',
    fontSize: '10px',
    fontWeight: '700',
    cursor: 'pointer',
    textTransform: 'uppercase',
    letterSpacing: '0.4px',
    transition: 'all 0.3s ease'
};

const betterBadgeStyle = {
    position: 'absolute',
    top: '-10px',
    right: '10px',
    backgroundColor: 'var(--primary-accent)',
    color: 'white',
    padding: '2px 8px',
    borderRadius: '10px',
    fontSize: '10px',
    fontWeight: '900',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    boxShadow: '0 4px 10px rgba(0, 201, 114, 0.4)',
    zIndex: 5
};

const userActionsStyle = {
    position: 'absolute',
    bottom: '-25px',
    right: '0',
    display: 'flex',
    gap: '6px',
    padding: '4px',
    backgroundColor: '#0f172a',
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
    zIndex: 10
};

const userActionIconStyle = {
    background: 'transparent',
    border: 'none',
    color: '#94a3b8',
    cursor: 'pointer',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
    outline: 'none',
    borderRadius: '4px'
};

const editInputStyle = {
    width: '100%',
    minHeight: '60px',
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    border: '1px solid var(--primary-accent)',
    borderRadius: '8px',
    color: 'white',
    padding: '8px',
    fontSize: '13px',
    resize: 'vertical',
    outline: 'none',
    boxShadow: '0 0 10px rgba(0, 201, 114, 0.2)'
};

const editSaveButtonStyle = {
    backgroundColor: 'var(--primary-accent)',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    padding: '4px 10px',
    fontSize: '11px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
};

const editCancelButtonStyle = {
    backgroundColor: 'transparent',
    color: '#94a3b8',
    border: '1px solid #334155',
    borderRadius: '4px',
    padding: '4px 10px',
    fontSize: '11px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
};

export default ChatArenaPage;
