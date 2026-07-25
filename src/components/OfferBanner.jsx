import React, { useState } from 'react';
import { X, Sun } from 'lucide-react';

const OfferBanner = () => {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) return null;

    return (
        <div style={bannerWrapperStyle}>
            <div style={marqueeContainerStyle}>
                <div style={marqueeContentStyle} className="marquee-content">
                    {[...Array(10)].map((_, i) => (
                        <span key={i} style={offerTextStyle}>
                            <Sun size={18} fill="#fff" stroke="#fff" style={{ marginRight: '8px', animation: 'spin 10s linear infinite' }} />
                            <span className="shimmer-text">Summer Sale: 40% OFF SITEWIDE!</span>
                            <Sun size={18} fill="#fff" stroke="#fff" style={{ marginLeft: '8px', marginRight: '40px', animation: 'spin 10s linear infinite' }} />
                        </span>
                    ))}
                </div>
            </div>
            <button
                onClick={() => setIsVisible(false)}
                style={closeButtonStyle}
                title="Dismiss"
                onMouseOver={e => e.currentTarget.style.background = 'rgba(0,0,0,0.4)'}
                onMouseOut={e => e.currentTarget.style.background = 'rgba(0,0,0,0.2)'}
            >
                <X size={18} />
            </button>
            <style>
                {`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @keyframes shimmer {
                    0% { background-position: -200% center; }
                    100% { background-position: 200% center; }
                }
                .marquee-content {
                    display: inline-flex;
                    white-space: nowrap;
                    animation: marquee 30s linear infinite;
                }
                .marquee-content:hover {
                    animation-play-state: paused;
                }
                .shimmer-text {
                    background: linear-gradient(90deg, #fff 0%, #ffeaa7 25%, #fff 50%, #ffeaa7 75%, #fff 100%);
                    background-size: 200% auto;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    animation: shimmer 3s linear infinite;
                    font-weight: 900;
                }
                `}
            </style>
        </div>
    );
};

const bannerWrapperStyle = {
    width: '100%',
    height: '45px',
    background: 'linear-gradient(90deg, #FFD700 0%, #FF8C00 50%, #FF4500 100%)',
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
    zIndex: 2000,
    boxShadow: '0 4px 15px rgba(255, 140, 0, 0.3)',
    borderBottom: '1px solid rgba(255,255,255,0.2)',
    position: 'relative',
    fontFamily: "'Outfit', 'Inter', sans-serif"
};

const marqueeContainerStyle = {
    flex: 1,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center'
};

const marqueeContentStyle = {
    display: 'flex',
    alignItems: 'center'
};

const offerTextStyle = {
    color: 'white',
    fontSize: '15px',
    fontWeight: '800',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    display: 'flex',
    alignItems: 'center',
    textShadow: '0 2px 4px rgba(0,0,0,0.2)'
};

const closeButtonStyle = {
    background: 'rgba(0,0,0,0.2)',
    border: 'none',
    color: 'white',
    width: '45px',
    height: '45px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    flexShrink: 0,
    borderLeft: '1px solid rgba(255,255,255,0.1)'
};

export default OfferBanner;
