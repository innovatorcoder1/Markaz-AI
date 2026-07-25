import React from 'react';
import FeatureLayout from '../components/FeatureLayout';
import SEO from '../components/SEO';

const CanvaPage = () => {
    return (
        <FeatureLayout>
            <SEO title="Canva Integration" />
            <div style={cardHeaderStyle} className="fade-in">
                <div style={headerIconCircleStyle}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="var(--primary-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M2 17L12 22L22 17" stroke="var(--primary-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M2 12L12 17L22 12" stroke="var(--primary-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <h1 style={headerTitleStyle}>Canva Designer</h1>
                    <span style={headerSubtitleStyle}>Create professional designs with Canva</span>
                </div>
            </div>

            <div style={editorContainerStyle} className="slide-up">
                <a
                    href="https://www.canva.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={externalLinkButtonStyle}
                    className="hover-lift ripple"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '12px' }}>
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                    Canva
                </a>
            </div>
            <style>
                {`
                .hover-lift {
                    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
                }
                .hover-lift:hover {
                    transform: scale(1.05) translateY(-4px);
                    box-shadow: 0 12px 30px rgba(0, 201, 114, 0.3) !important;
                }
                .ripple {
                    position: relative;
                    overflow: hidden;
                }
                .ripple:after {
                    content: "";
                    display: block;
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    top: 0;
                    left: 0;
                    pointer-events: none;
                    background-image: radial-gradient(circle, #fff 10%, transparent 10.01%);
                    background-repeat: no-repeat;
                    background-position: 50%;
                    transform: scale(10, 10);
                    opacity: 0;
                    transition: transform .5s, opacity 1s;
                }
                .ripple:active:after {
                    transform: scale(0, 0);
                    opacity: .3;
                    transition: 0s;
                }
                `}
            </style>
        </FeatureLayout>
    );
};

const pageStyle = {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    width: '100vw',
    overflow: 'hidden',
    backgroundColor: 'transparent',
};

const contentStyle = {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
};

const mainContentStyle = {
    flex: 1,
    padding: '24px',
    backgroundColor: 'transparent',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
};

const cardHeaderStyle = {
    backgroundColor: '#0f172a',
    borderRadius: '20px',
    padding: '28px',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    boxShadow: '0 10px 25px rgba(15, 23, 42, 0.2)',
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
};

const editorContainerStyle = {
    flex: 1,
    backgroundColor: '#1e293b',
    borderRadius: '24px',
    padding: '40px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid #334155',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
    minHeight: '400px',
};

const externalLinkButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px 32px',
    backgroundColor: 'var(--primary-accent, #00c972)',
    color: 'white',
    borderRadius: '16px',
    fontSize: '16px',
    fontWeight: '700',
    textDecoration: 'none',
    boxShadow: '0 8px 20px rgba(0, 201, 114, 0.2)',
    transition: 'all 0.3s ease',
};

export default CanvaPage;
