import React from 'react';

const ParticlesBackground = ({ background }) => {
    return (
        <>
            <div style={{ ...particlesContainerStyle, background: background || particlesContainerStyle.background }}>
                {[...Array(30)].map((_, i) => (
                    <div
                        key={i}
                        style={{
                            ...particleStyle,
                            left: `${Math.random() * 100}%`,
                            animationDelay: `-${Math.random() * 20}s`,
                            animationDuration: `${15 + Math.random() * 10}s`,
                            width: `${2 + Math.random() * 4}px`,
                            height: `${2 + Math.random() * 4}px`,
                            opacity: 0.2 + Math.random() * 0.3,
                            '--drift': `${Math.random() * 200 - 100}px`
                        }}
                        className="particle"
                    />
                ))}
            </div>
            <style>
                {`
                @keyframes floatUp {
                    0% {
                        transform: translateY(100vh) translateX(0);
                        opacity: 0;
                    }
                    10% {
                        opacity: 0.8;
                    }
                    90% {
                        opacity: 0.8;
                    }
                    100% {
                        transform: translateY(-100vh) translateX(var(--drift));
                        opacity: 0;
                    }
                }
                
                .particle {
                    animation: floatUp linear infinite;
                    pointer-events: none;
                }
                `}
            </style>
        </>
    );
};

const particlesContainerStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: -1,
    background: 'transparent',
    overflow: 'hidden'
};

const particleStyle = {
    position: 'absolute',
    bottom: '-20px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(103, 61, 230, 0.6) 0%, rgba(103, 61, 230, 0.1) 100%)',
    boxShadow: '0 0 15px rgba(103, 61, 230, 0.3)'
};

export default ParticlesBackground;
