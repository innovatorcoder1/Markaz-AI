import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import { useTheme } from '../context/ThemeContext';
import ParticlesBackground from './ParticlesBackground';
import { Plus, ChevronRight, Menu } from 'lucide-react';

const FeatureLayout = ({ children, disableScroll = false, disablePadding = false }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const { theme } = useTheme();

    return (
        <div style={pageStyle}>
            <ParticlesBackground background={theme === 'dark' ? "rgba(15, 23, 42, 0.9)" : "rgba(248, 250, 252, 0.9)"} />
            <div style={{ position: 'relative', zIndex: 100 }}>
                <Header />
            </div>
            <div style={{ ...contentStyle, position: 'relative' }}>
                <Sidebar
                    isOpen={isSidebarOpen}
                    isCollapsed={isSidebarCollapsed}
                    onNewChat={() => setIsSidebarOpen(false)}
                    onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                />
                {isSidebarOpen && (
                    <div
                        style={overlayStyle}
                        onClick={() => setIsSidebarOpen(false)}
                    />
                )}
                <main style={mainContentStyle(disableScroll, disablePadding)}>
                    {/* Mobile Sidebar Toggle */}
                    <button
                        className="mobile-sidebar-toggle"
                        onClick={() => setIsSidebarOpen(true)}
                        style={mobileToggleStyle}
                    >
                        <Menu size={20} color="white" />
                    </button>


                    {children}
                </main>
            </div>

            {/* Global Style overrides if needed */}
            <style>
                {`
                /* Mobile Toggle */
                .mobile-sidebar-toggle {
                    display: none;
                    position: absolute;
                    top: 15px;
                    left: 15px;
                    width: 36px;
                    height: 36px;
                    background: rgba(15, 23, 42, 0.8);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 8px;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    z-index: 99; /* Below Header, above content */
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
                }

                @media (max-width: 768px) {
                    .mobile-sidebar-toggle {
                        display: flex !important;
                    }
                }



                /* Responsive Layout Utilities - RESTORED */
                .feature-workspace {
                    display: flex;
                    gap: 24px;
                    flex: 1;
                    min-height: 0;
                    overflow: hidden;
                    width: 100%;
                }

                .feature-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 24px;
                }

                .feature-panel-left {
                    flex: 0 0 360px;
                    display: flex;
                    flex-direction: column;
                    gap: 24px;
                    overflow-y: auto;
                    padding-right: 4px;
                }
                
                .feature-glass-card {
                    grid-column: span 1;
                }
                
                .feature-glass-card-wide {
                    grid-column: span 2;
                }

                @media (max-width: 1100px) {
                    .feature-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                    .feature-glass-card-wide {
                        grid-column: span 2;
                    }
                }

                @media (max-width: 900px) {
                    .feature-panel-left {
                        flex: 0 0 300px;
                    }
                }

                @media (max-width: 768px) {
                    .pc-sidebar-toggle {
                        display: none !important;
                    }
                    
                    /* Workspace Mobile */
                    .feature-workspace {
                        flex-direction: column;
                        overflow-y: auto; /* Scroll vert on mobile */
                        padding-bottom: 40px;
                    }

                    .feature-panel-left {
                        flex: none;
                        width: 100%;
                        height: auto;
                        overflow-y: visible;
                    }

                    /* Grid Mobile */
                    .feature-grid {
                        grid-template-columns: 1fr;
                        padding-bottom: 40px;
                    }
                    
                    .feature-glass-card, .feature-glass-card-wide {
                        grid-column: span 1;
                    }
                }
                `}
            </style>
        </div>
    );
};

// Styles copied/adapted from ImageGenerationPage & ChatPage
const pageStyle = {
    display: 'flex',
    flexDirection: 'column',
    height: '100dvh', // responsive height for mobile browsers
    width: '100%',
    overflow: 'hidden',
    backgroundColor: 'var(--bg-main)',
};

const contentStyle = {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
};

const mainContentStyle = (disableScroll, disablePadding) => ({
    flex: 1,
    padding: disablePadding ? '0' : '24px',
    backgroundColor: 'transparent',
    overflowY: disableScroll ? 'hidden' : 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: disablePadding ? '0' : '24px',
    position: 'relative', // Context for absolute toggle button
});

const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 1090, // BELOW Sidebar (1100) but above content
};



const mobileToggleStyle = {
    // Style handled in CSS class
};

export default FeatureLayout;
