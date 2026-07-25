import React, { useState, useRef, useEffect } from 'react';
import { Settings, Sun, Moon, Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube, Bell, Globe, X, ChevronRight, User, LogOut } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const SettingsMenu = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const menuRef = useRef(null);

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const socialLinks = [
        { icon: <Facebook size={18} />, url: "https://www.facebook.com/share/16mLvPFQaJ/?mibextid=wwXIfr" },
        { icon: <Instagram size={18} />, url: "https://www.instagram.com/arteanalytics?igsh=MTI0MWptZTZwZmM1" },
        { icon: <Linkedin size={18} />, url: "https://www.linkedin.com/company/arte-analytics-solutions/posts/?feedView=all" },
        { icon: <Youtube size={18} />, url: "https://www.youtube.com/@ArteAnalytics" },
    ];

    return (
        <div style={{ position: 'relative' }} ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={iconButtonStyle}
                className="settings-trigger"
                title="Settings"
            >
                <Settings size={22} className={isOpen ? 'rotate-90' : ''} />
            </button>

            {isOpen && (
                <div style={dropdownStyle} className="fade-in-slide-up">
                    <div style={headerStyle}>
                        <h3 style={titleStyle}>Settings</h3>
                        <button onClick={() => setIsOpen(false)} style={closeButtonStyle}>
                            <X size={18} />
                        </button>
                    </div>

                    <div style={contentStyle}>
                        {/* User Profile Section (If logged in) */}
                        {user && (
                            <div style={{ ...sectionStyle, borderBottom: '1px solid rgba(255, 255, 255, 0.05)', paddingBottom: '16px', marginBottom: '8px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={avatarStyle}>
                                        <User size={20} color="white" />
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <span style={{ fontSize: '14px', fontWeight: '700', color: 'white' }}>{user.name || 'User'}</span>
                                        <span style={{ fontSize: '12px', color: '#94a3b8' }}>{user.email}</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* General Section */}
                        <div style={sectionStyle}>
                            <h4 style={sectionTitleStyle}>General</h4>
                            <div style={itemStyle}>
                                <div style={itemLabelStyle}>
                                    <Bell size={16} color="var(--primary-accent)" />
                                    <span>Notifications</span>
                                </div>
                                <div className="toggle-switch">
                                    <input type="checkbox" id="notif-toggle" defaultChecked />
                                    <label htmlFor="notif-toggle"></label>
                                </div>
                            </div>
                            <div style={itemStyle}>
                                <div style={itemLabelStyle}>
                                    <Globe size={16} color="var(--primary-accent)" />
                                    <span>Language</span>
                                </div>
                                <span style={valueStyle}>English <ChevronRight size={14} /></span>
                            </div>
                        </div>

                        {/* Mode Section */}
                        <div style={sectionStyle}>
                            <h4 style={sectionTitleStyle}>Mode</h4>
                            <div style={itemStyle} onClick={toggleTheme} className="clickable-item">
                                <div style={itemLabelStyle}>
                                    {theme === 'dark' ? <Sun size={16} color="#fbbf24" /> : <Moon size={16} color="#64748b" />}
                                    <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                                </div>
                                <div className={`theme-indicator ${theme}`}>
                                    <div className="indicator-ball"></div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Section */}
                        <div style={sectionStyle}>
                            <h4 style={sectionTitleStyle}>Contact Us</h4>
                            <div style={contactListStyle}>
                                <a href="mailto:info@arteanalytics.com" style={contactLinkStyle}>
                                    <Mail size={14} /> info@arteanalytics.com
                                </a>
                                <a href="tel:+923360000283" style={contactLinkStyle}>
                                    <Phone size={14} /> +92 336 0000283
                                </a>
                                <div style={addressStyle}>
                                    <MapPin size={14} style={{ minWidth: '14px' }} />
                                    <span>Malikabad shopping mall, Rawalpindi, Pakistan.</span>
                                </div>
                            </div>

                            <div style={socialGridStyle}>
                                {socialLinks.map((social, idx) => (
                                    <a
                                        key={idx}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={socialIconStyle}
                                        className="social-hover"
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Account Section */}
                        {user && (
                            <div style={{ ...sectionStyle, borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '16px' }}>
                                <button
                                    onClick={() => {
                                        logout();
                                        navigate('/login');
                                        setIsOpen(false);
                                    }}
                                    style={logoutButtonStyle}
                                    className="logout-hover"
                                >
                                    <LogOut size={16} />
                                    <span>Logout from Account</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <style>
                {`
                .settings-trigger {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    color: var(--text-secondary);
                }
                .settings-trigger:hover {
                    color: var(--primary-accent);
                    transform: scale(1.1);
                }
                .rotate-90 {
                    transform: rotate(90deg);
                    color: var(--primary-accent);
                }

                @keyframes fadeInSlideUp {
                    from { opacity: 0; transform: translateY(10px) scale(0.95); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }

                .fade-in-slide-up {
                    animation: fadeInSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
                }

                .clickable-item {
                    cursor: pointer;
                    transition: background 0.2s ease;
                    border-radius: 8px;
                    padding: 8px !important;
                    margin: 0 -8px;
                }
                .clickable-item:hover {
                    background: rgba(255, 255, 255, 0.05);
                }

                .toggle-switch { position: relative; width: 36px; height: 20px; }
                .toggle-switch input { opacity: 0; width: 0; height: 0; }
                .toggle-switch label {
                    position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0;
                    background-color: #334155; transition: .4s; border-radius: 20px;
                }
                .toggle-switch label:before {
                    position: absolute; content: ""; height: 14px; width: 14px; left: 3px; bottom: 3px;
                    background-color: white; transition: .4s; border-radius: 50%;
                }
                .toggle-switch input:checked + label { background-color: var(--primary-accent); }
                .toggle-switch input:checked + label:before { transform: translateX(16px); }

                .theme-indicator {
                    width: 36px; height: 20px; background: #334155; border-radius: 20px; position: relative;
                }
                .indicator-ball {
                    position: absolute; width: 14px; height: 14px; background: white; border-radius: 50%;
                    top: 3px; left: 3px; transition: 0.4s;
                }
                .theme-indicator.dark .indicator-ball { transform: translateX(16px); background: #fbbf24; }

                .social-hover:hover {
                    color: var(--primary-accent) !important;
                    transform: translateY(-3px);
                }
                .logout-hover:hover {
                    background: rgba(239, 68, 68, 0.1) !important;
                    color: #ef4444 !important;
                }
                `}
            </style>
        </div>
    );
};

const iconButtonStyle = {
    background: 'none',
    border: 'none',
    padding: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
};

const dropdownStyle = {
    position: 'absolute',
    top: '45px',
    right: '0',
    width: '300px',
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    backdropFilter: 'blur(20px)',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
    zIndex: 1000,
    overflow: 'hidden',
};

const headerStyle = {
    padding: '16px 20px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
};

const titleStyle = {
    margin: 0,
    fontSize: '18px',
    fontWeight: '700',
    color: 'white',
};

const closeButtonStyle = {
    background: 'none',
    border: 'none',
    color: '#94a3b8',
    cursor: 'pointer',
    padding: '4px',
};

const contentStyle = {
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
};

const sectionStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
};

const sectionTitleStyle = {
    margin: 0,
    fontSize: '12px',
    fontWeight: '600',
    color: 'var(--primary-accent)',
    textTransform: 'uppercase',
    letterSpacing: '1px',
};

const itemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '4px 0',
};

const itemLabelStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '14px',
    color: 'white',
};

const valueStyle = {
    fontSize: '12px',
    color: '#94a3b8',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
};

const contactListStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
};

const contactLinkStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '13px',
    color: '#cbd5e1',
    textDecoration: 'none',
    transition: 'color 0.2s',
    '&:hover': { color: 'var(--primary-accent)' }
};

const addressStyle = {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    fontSize: '13px',
    color: '#94a3b8',
    lineHeight: '1.4',
};

const socialGridStyle = {
    display: 'flex',
    gap: '12px',
    marginTop: '10px',
    paddingTop: '16px',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
};

const socialIconStyle = {
    color: '#94a3b8',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
};

const avatarStyle = {
    width: '40px',
    height: '40px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #00c972 0%, #15a7e0 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(0, 201, 114, 0.2)',
};

const logoutButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    width: '100%',
    padding: '12px',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '12px',
    color: '#94a3b8',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
};

export default SettingsMenu;
