import React, { useState, useContext } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { ChatContext } from '../context/ChatContext';
import {
    Plus,
    MessageSquare,
    Brain,
    Image as ImageIcon,
    FileText,
    BookOpen,
    Palette,
    Briefcase,
    ChevronDown,
    ChevronRight,
    PlayCircle,
    Sparkles,
    History,
    X,
    Trash2,
    MoreVertical,
    Edit,
    Share2,
    Check,
    Menu
} from 'lucide-react';

const Sidebar = ({ onNewChat, isOpen, isCollapsed, onToggleCollapse }) => {
    const navigate = useNavigate();
    const { chats, currentChatId, setCurrentChatId, createNewChat } = useContext(ChatContext);
    const [isImageVideoOpen, setIsImageVideoOpen] = useState(false);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [isDocumentsOpen, setIsDocumentsOpen] = useState(false);
    const [isCareerOpen, setIsCareerOpen] = useState(false);
    const [isCoursesOpen, setIsCoursesOpen] = useState(false);
    const [showHistory, setShowHistory] = useState(false);

    const matchPath = (path) => {
        // Simple check to see if we are already on the page to prevent reload if desired, 
        // though standard navigate is fine.
        return window.location.pathname === path;
    };

    const services = [
        {
            name: 'Chat',
            icon: <MessageSquare size={16} />,
            isNested: true,
            isOpen: isChatOpen,
            toggle: () => setIsChatOpen(!isChatOpen),
            subItems: [
                { name: 'AI Chat', icon: <Brain size={14} />, action: () => navigate('/chat') },
                { name: 'Chat Arena', icon: <MessageSquare size={14} />, action: () => navigate('/chat-arena') }
            ]
        },
        {
            name: 'Image & Video',
            icon: <ImageIcon size={16} />,
            isNested: true,
            isOpen: isImageVideoOpen,
            toggle: () => setIsImageVideoOpen(!isImageVideoOpen),
            subItems: [
                { name: 'Image Generation', icon: <Palette size={14} />, action: () => navigate('/image-generation') },
                { name: 'Video Generation', icon: <PlayCircle size={14} />, action: () => navigate('/video-generation') }
            ]
        },
        {
            name: 'Documents',
            icon: <FileText size={16} />,
            isNested: true,
            isOpen: isDocumentsOpen,
            toggle: () => setIsDocumentsOpen(!isDocumentsOpen),
            subItems: [
                { name: 'Analyze Documents', icon: <FileText size={14} />, action: () => navigate('/analyze-documents') },
                { name: 'Generate Documents', icon: <Plus size={14} />, action: () => navigate('/generate-documents') }
            ]
        },
        {
            name: 'Courses',
            icon: <BookOpen size={16} />,
            isNested: true,
            isOpen: isCoursesOpen,
            toggle: () => setIsCoursesOpen(!isCoursesOpen),
            subItems: [
                {
                    name: 'ITechSkill Courses',
                    icon: <BookOpen size={14} />,
                    action: () => window.open('http://itechskill.com/', '_blank')
                }
            ]
        },
        { name: 'Canva', icon: <Palette size={16} />, action: () => navigate('/canva') },
        {
            name: 'Career Counseling',
            icon: <Briefcase size={16} />,
            isNested: true,
            isOpen: isCareerOpen,
            toggle: () => setIsCareerOpen(!isCareerOpen),
            subItems: [
                { name: 'Career Development Counselling', icon: <Briefcase size={14} />, action: () => navigate('/career-development') },
                { name: 'Psychological Career Counselling', icon: <Brain size={14} />, action: () => navigate('/psychological-counselling') }
            ]
        },
    ];

    const handleNewChat = () => {
        createNewChat();
        navigate('/chat');
        if (onNewChat) {
            onNewChat();
        }
    };

    return (
        <aside
            style={{
                ...sidebarStyle,
                width: isCollapsed ? '70px' : '260px',
                padding: isCollapsed ? '15px 8px' : '15px 12px',
                borderRight: '1px solid var(--border-color)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                opacity: 1,
                pointerEvents: 'auto',
                overflowX: 'hidden',
                overflowY: 'auto'
            }}
            className={`sidebar-responsive ${isOpen ? 'mobile-open' : ''} ${isCollapsed ? 'collapsed' : ''}`}
        >
            {/* AI Powered Section */}
            <div style={{ ...sectionStyle, alignItems: isCollapsed ? 'center' : 'stretch' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <p style={{ ...sectionTitleStyle, display: isCollapsed ? 'none' : 'block', margin: 0 }}>AI POWERED</p>
                    {!isCollapsed && (
                        <button
                            onClick={onToggleCollapse}
                            style={innerToggleStyle}
                            className="inner-sidebar-toggle"
                            title="Collapse Sidebar"
                        >
                            <Menu size={16} strokeWidth={3} />
                        </button>
                    )}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', flexDirection: isCollapsed ? 'column' : 'row' }}>
                    {isCollapsed && (
                        <button
                            onClick={onToggleCollapse}
                            style={{ ...innerToggleStyle, marginBottom: '8px' }}
                            className="inner-sidebar-toggle"
                            title="Expand Sidebar"
                        >
                            <Menu size={18} strokeWidth={3} />
                        </button>
                    )}
                    <div
                        style={{
                            ...customAgentBtnStyle,
                            padding: isCollapsed ? '10px' : '8px 10px',
                            justifyContent: isCollapsed ? 'center' : 'flex-start',
                            flex: 1
                        }}
                        className="custom-agent-btn hover-lift"
                        onClick={() => navigate('/custom-agent')}
                        title={isCollapsed ? "Custom Agent" : ""}
                    >
                        <div style={customAgentIconWrapperStyle}>
                            <Sparkles size={16} color="#fff" />
                        </div>
                        {!isCollapsed && (
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                <span style={{ fontWeight: '800', fontSize: '13px' }}>Custom Agent</span>
                                <span style={{ fontSize: '9px', opacity: 0.8 }}>Tailor your AI assistant</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Navigation Section (Other pages buttons) */}
            <div style={{ ...sectionStyle, alignItems: isCollapsed ? 'center' : 'stretch' }}>
                <div style={{ ...sectionTitleStyle, display: isCollapsed ? 'none' : 'block' }}>Services</div>
                {services.map((service, index) => (
                    <div key={index} style={{ width: '100%' }}>
                        <div
                            style={{ ...navItemCardStyle, justifyContent: isCollapsed ? 'center' : 'flex-start', padding: isCollapsed ? '10px' : '8px 10px' }}
                            className="sidebar-btn"
                            onClick={() => {
                                if (isCollapsed) return service.action && service.action();
                                if (service.isNested) {
                                    service.toggle();
                                } else if (service.action) {
                                    service.action();
                                }
                            }}
                            title={isCollapsed ? service.name : ""}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: isCollapsed ? '0' : '10px', justifyContent: isCollapsed ? 'center' : 'flex-start' }}>
                                <div style={iconBoxStyle}>{service.icon}</div>
                                {!isCollapsed && <span style={itemTextStyle}>{service.name}</span>}
                            </div>
                            {!isCollapsed && service.isNested && (
                                service.isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />
                            )}
                        </div>

                        {/* Nested Items - Hidden in Collapsed State */}
                        {!isCollapsed && service.isNested && service.isOpen && (
                            <div style={subSectionStyle}>
                                {service.subItems.map((sub, sIdx) => (
                                    <div
                                        key={sIdx}
                                        style={subItemCardStyle}
                                        className="sidebar-btn"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            if (sub.action) sub.action();
                                        }}
                                    >
                                        <div style={subIconBoxStyle}>{sub.icon}</div>
                                        <span style={subItemTextStyle}>{sub.name}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div style={dividerStyle} />

            {/* Action Section */}
            <div style={{ ...actionSectionStyle, alignItems: isCollapsed ? 'center' : 'stretch' }}>
                <button
                    style={{ ...newChatButtonStyle, padding: isCollapsed ? '10px' : '10px', justifyContent: isCollapsed ? 'center' : 'center' }}
                    className="primary-btn"
                    onClick={handleNewChat}
                    title={isCollapsed ? "New Chat" : ""}
                >
                    <Plus size={16} style={{ strokeWidth: 3 }} />
                    {!isCollapsed && <span style={{ fontWeight: 'bold', fontSize: '13px' }}>New Chat</span>}
                </button>

                {/* History Button (Now next to New Chat) */}
                <button
                    style={{ ...historyButtonStyle, padding: isCollapsed ? '10px' : '10px', justifyContent: isCollapsed ? 'center' : 'center' }}
                    className="sidebar-btn"
                    onClick={() => setShowHistory(true)}
                    title={isCollapsed ? "History" : ""}
                >
                    <History size={15} />
                    {!isCollapsed && <span style={{ fontWeight: '600', fontSize: '13px' }}>History</span>}
                </button>
            </div>

            {/* History Modal */}
            {showHistory && createPortal(
                <HistoryModal
                    chats={chats}
                    currentChatId={currentChatId}
                    onSelect={(id) => {
                        setCurrentChatId(id);
                        navigate('/chat');
                        setShowHistory(false);
                    }}
                    onClose={() => setShowHistory(false)}
                />,
                document.body
            )}

            <style>
                {`
                .sidebar-btn {
                    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1) !important;
                }
                .sidebar-btn:hover {
                    transform: translateX(4px);
                    background-color: rgba(255, 255, 255, 0.05) !important;
                    border-color: var(--primary-accent) !important;
                }
                .sidebar-btn:active {
                    transform: scale(0.98);
                }
                
                .primary-btn {
                    transition: all 0.2s ease !important;
                }
                .primary-btn:hover {
                    box-shadow: 0 4px 15px rgba(0, 201, 114, 0.4) !important;
                    transform: translateY(-2px);
                    filter: brightness(1.1);
                }

                .history-btn {
                    transition: all 0.2s ease;
                }
                .history-btn:hover {
                    background-color: rgba(255, 255, 255, 0.05);
                    padding-left: 12px !important;
                    color: var(--primary-accent) !important;
                }

                @media (max-width: 768px) {
                    .sidebar-responsive {
                        position: fixed !important;
                        top: 0;
                        left: 0;
                        z-index: 1100 !important;
                        height: 100vh !important;
                        width: 280px !important;
                        box-shadow: 5px 0 25px rgba(0,0,0,0.6) !important;
                        transform: translateX(-100%);
                    }
                    .sidebar-responsive.mobile-open {
                        transform: translateX(0);
                    }
                }
                /* Custom Agent Button Animation */
                .custom-agent-btn {
                    position: relative;
                    overflow: hidden;
                    background: linear-gradient(135deg, var(--primary-accent) 0%, #a855f7 100%) !important;
                    animation: gradientShift 5s infinite alternate;
                    background-size: 200% 200% !important;
                    border: none !important;
                    color: #fff !important;
                }
                
                @keyframes gradientShift {
                    0% { background-position: 0% 50%; }
                    100% { background-position: 100% 50%; }
                }

                .custom-agent-btn::before {
                    content: '';
                    position: absolute;
                    top: -50%;
                    left: -50%;
                    width: 200%;
                    height: 200%;
                    background: rgba(255, 255, 255, 0.1);
                    transform: rotate(45deg);
                    animation: shine 3s infinite;
                }

                @keyframes shine {
                    0% { left: -100%; }
                    100% { left: 100%; }
                }

                /* Custom Scrollbar for Sidebar */
                .sidebar-responsive::-webkit-scrollbar {
                    width: 6px;
                }
                .sidebar-responsive::-webkit-scrollbar-track {
                    background: transparent;
                }
                .sidebar-responsive::-webkit-scrollbar-thumb {
                    background-color: rgba(255, 255, 255, 0.1);
                    border-radius: 3px;
                }
                .sidebar-responsive::-webkit-scrollbar-thumb:hover {
                    background-color: rgba(255, 255, 255, 0.2);
                }

                .inner-sidebar-toggle {
                    background: transparent;
                    border: none;
                    color: var(--text-secondary);
                    width: 32px;
                    height: 32px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                .inner-sidebar-toggle:hover {
                    color: var(--primary-accent);
                    transform: scale(1.1);
                }
                .inner-sidebar-toggle:active {
                    transform: scale(0.95);
                }
                `}
            </style>
        </aside>
    );
};

const sidebarStyle = {
    width: '240px',
    backgroundColor: 'var(--bg-secondary)',
    borderRight: '1px solid var(--border-color)',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    padding: '12px 10px',
    overflowY: 'auto',
    // Removed scrollbarWidth: 'none' to allow scrollbar
    color: 'var(--text-primary)',
};

const sectionStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    marginBottom: '10px',
};

const subSectionStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    marginTop: '4px',
    paddingLeft: '12px',
};

const navItemCardStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '8px 10px',
    backgroundColor: 'var(--bg-tertiary)',
    border: '1px solid var(--border-color)',
    borderRadius: '12px',
    cursor: 'pointer',
    color: 'var(--text-primary)',
    fontSize: '13px',
    boxShadow: '0 2px 4px var(--shadow-color)',
};

const subItemCardStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 10px',
    backgroundColor: 'var(--bg-main)',
    border: '1px solid var(--border-color)',
    borderRadius: '10px',
    cursor: 'pointer',
    color: 'var(--text-secondary)',
    fontSize: '12px',
    boxShadow: '0 1px 2px var(--shadow-color)',
};

const iconBoxStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--primary-accent)',
};

const subIconBoxStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#64748b',
};

const dividerStyle = {
    height: '1px',
    backgroundColor: 'var(--border-color)',
    margin: '8px 0 15px 0',
};

const customAgentBtnStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 10px',
    borderRadius: '10px',
    cursor: 'pointer',
    color: '#fff',
    boxShadow: '0 4px 12px rgba(0, 201, 114, 0.2)',
    position: 'relative',
    transition: 'all 0.3s ease',
};

const customAgentIconWrapperStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: '6px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(4px)',
};

const innerToggleStyle = {
    transition: 'all 0.3s ease',
};

const actionSectionStyle = {
    marginBottom: '10px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
};

const newChatButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    width: '100%',
    padding: '10px',
    marginBottom: '8px',
    backgroundColor: 'var(--primary-accent)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    boxShadow: '0 2px 8px rgba(0,201,114,0.3)',
    cursor: 'pointer',
};

const historyListStyle = {
    flex: 1,
    overflowY: 'auto',
};

const sectionTitleStyle = {
    fontSize: '10px',
    fontWeight: '800',
    color: 'white',
    textTransform: 'uppercase',
    marginBottom: '8px',
    paddingLeft: '5px',
    letterSpacing: '1px',
};

const historyItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 12px',
    borderRadius: '8px',
    cursor: 'pointer',
    color: '#94a3b8',
    fontSize: '13px',
};

const itemTextStyle = {
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    fontWeight: '600',
};

const subItemTextStyle = {
    fontWeight: '500',
};

const historyItemTextStyle = {
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    fontWeight: '400',
};

const HistoryModal = ({ chats, currentChatId, onSelect, onClose }) => {
    const { deleteChat, updateChatTitle, shareChat } = useContext(ChatContext);
    const [menuOpenId, setMenuOpenId] = useState(null);
    const [renamingId, setRenamingId] = useState(null);
    const [renameValue, setRenameValue] = useState("");
    const [copiedId, setCopiedId] = useState(null);

    const handleMenuClick = (e, chatId) => {
        e.stopPropagation();
        setMenuOpenId(menuOpenId === chatId ? null : chatId);
    };

    const handleRenameStart = (e, chat) => {
        e.stopPropagation();
        setRenamingId(chat.id);
        setRenameValue(chat.title);
        setMenuOpenId(null);
    };

    const handleRenameSave = (e) => {
        e.stopPropagation();
        if (renamingId && renameValue.trim()) {
            updateChatTitle(renamingId, renameValue.trim());
            setRenamingId(null);
        }
    };

    const handleShare = (e, chatId) => {
        e.stopPropagation();
        const success = shareChat(chatId);
        if (success) {
            setCopiedId(chatId);
            setTimeout(() => setCopiedId(null), 2000);
            setMenuOpenId(null);
        }
    };

    const handleDelete = (e, chatId) => {
        e.stopPropagation();
        if (window.confirm("Are you sure you want to delete this chat?")) {
            deleteChat(chatId);
            setMenuOpenId(null);
        }
    };

    // Close menu when clicking outside
    React.useEffect(() => {
        const handleClickOutside = () => setMenuOpenId(null);
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);
    return (
        <div style={modalOverlayStyle} className="fade-in" onClick={onClose}>
            <div
                style={modalContentStyle}
                className="scale-in"
                onClick={e => e.stopPropagation()}
            >
                <div style={modalHeaderStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <History size={20} color="var(--primary-accent)" />
                        <h2 style={{ margin: 0, fontSize: '18px', color: 'white' }}>Chat History</h2>
                    </div>
                    <button onClick={onClose} style={closeButtonStyle} className="hover-rotate">
                        <X size={20} />
                    </button>
                </div>

                <div style={modalListStyle}>
                    {chats.length > 0 ? (
                        chats.map(chat => (
                            <div
                                key={chat.id}
                                style={{
                                    ...historyItemStyle,
                                    backgroundColor: currentChatId === chat.id ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255,255,255,0.02)',
                                    border: currentChatId === chat.id ? '1px solid var(--primary-accent)' : '1px solid transparent',
                                    marginBottom: '8px',
                                    padding: '12px'
                                }}
                                className="history-btn input-hover"
                                onClick={() => onSelect(chat.id)}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, overflow: 'hidden' }}>
                                    <MessageSquare
                                        size={16}
                                        color={currentChatId === chat.id ? 'var(--primary-accent)' : '#94a3b8'}
                                    />
                                    <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', flex: 1 }}>
                                        {renamingId === chat.id ? (
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                <input
                                                    type="text"
                                                    value={renameValue}
                                                    onChange={(e) => setRenameValue(e.target.value)}
                                                    onClick={(e) => e.stopPropagation()}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter') handleRenameSave(e);
                                                    }}
                                                    autoFocus
                                                    style={renameInputStyle}
                                                />
                                                <button onClick={handleRenameSave} style={actionIconStyle}>
                                                    <Check size={14} color="var(--primary-accent)" />
                                                </button>
                                            </div>
                                        ) : (
                                            <span style={{
                                                ...historyItemTextStyle,
                                                color: currentChatId === chat.id ? '#f1f5f9' : '#e2e8f0',
                                                fontWeight: currentChatId === chat.id ? '600' : '500',
                                                fontSize: '14px'
                                            }}>
                                                {chat.title || "Previous Conversation"}
                                            </span>
                                        )}
                                        <span style={{ fontSize: '11px', color: '#64748b' }}>
                                            {chat.lastTimestamp ? new Date(chat.lastTimestamp).toLocaleString() : 'Just now'}
                                        </span>
                                    </div>
                                </div>

                                <div style={{ position: 'relative' }}>
                                    <button
                                        onClick={(e) => handleMenuClick(e, chat.id)}
                                        style={menuButtonStyle}
                                        className="menu-btn"
                                    >
                                        <MoreVertical size={16} color="#94a3b8" />
                                    </button>

                                    {menuOpenId === chat.id && (
                                        <div style={dropdownMenuStyle} className="fade-in">
                                            <div
                                                style={dropdownItemStyle}
                                                onClick={(e) => handleRenameStart(e, chat)}
                                            >
                                                <Edit size={14} /> Rename
                                            </div>
                                            <div
                                                style={dropdownItemStyle}
                                                onClick={(e) => handleShare(e, chat.id)}
                                            >
                                                <Share2 size={14} /> Share
                                            </div>
                                            <div
                                                style={{ ...dropdownItemStyle, color: '#ef4444' }}
                                                onClick={(e) => handleDelete(e, chat.id)}
                                            >
                                                <Trash2 size={14} /> Delete
                                            </div>
                                        </div>
                                    )}

                                    {copiedId === chat.id && (
                                        <div style={copiedTooltipStyle}>Copied!</div>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '200px', opacity: 0.5 }}>
                            <History size={48} color="#64748b" style={{ marginBottom: '10px' }} />
                            <span style={{ color: '#94a3b8' }}>No history found</span>
                        </div>
                    )}
                </div>
            </div>
            <style>
                {`
                .scale-in { animation: scaleIn 0.2s ease-out; }
                @keyframes scaleIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
                .hover-rotate:hover { transform: rotate(90deg); color: #ef4444 !important; }
                `}
            </style>
        </div>
    );
};

const historyButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '10px',
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid var(--border-color)',
    borderRadius: '12px',
    color: '#94a3b8',
    cursor: 'pointer',
    transition: 'all 0.2s',
};

const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    backdropFilter: 'blur(5px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
};

const modalContentStyle = {
    backgroundColor: '#0f172a',
    border: '1px solid #1e293b',
    borderRadius: '20px',
    width: '90%',
    maxWidth: '500px',
    maxHeight: '80vh',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
};

const menuButtonStyle = {
    background: 'none',
    border: 'none',
    padding: '4px',
    cursor: 'pointer',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background 0.2s',
};

const dropdownMenuStyle = {
    position: 'absolute',
    right: '0',
    top: '100%',
    backgroundColor: '#1e293b',
    border: '1px solid #334155',
    borderRadius: '8px',
    width: '120px',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
    zIndex: 50,
    overflow: 'hidden',
};

const dropdownItemStyle = {
    padding: '8px 12px',
    fontSize: '13px',
    color: '#cbd5e1',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'background 0.2s',
};

const renameInputStyle = {
    background: 'rgba(0,0,0,0.2)',
    border: '1px solid var(--primary-accent)',
    borderRadius: '4px',
    color: 'white',
    padding: '2px 4px',
    fontSize: '14px',
    width: '100%',
    outline: 'none',
};

const actionIconStyle = {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '2px',
};

const copiedTooltipStyle = {
    position: 'absolute',
    right: '30px',
    top: '50%',
    transform: 'translateY(-50%)',
    backgroundColor: 'var(--primary-accent)',
    color: 'white',
    padding: '2px 6px',
    borderRadius: '4px',
    fontSize: '10px',
    pointerEvents: 'none',
};

const modalHeaderStyle = {
    padding: '20px',
    borderBottom: '1px solid #1e293b',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
};

const closeButtonStyle = {
    background: 'none',
    border: 'none',
    color: '#94a3b8',
    cursor: 'pointer',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s',
};

const modalListStyle = {
    padding: '16px',
    overflowY: 'auto',
    flex: 1,
};

export default Sidebar;
