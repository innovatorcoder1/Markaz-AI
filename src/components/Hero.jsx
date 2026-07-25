import React from 'react';
import { useNavigate } from 'react-router-dom';

// Import local assets
import metaLogo from '../assets/meta.png';
import openaiLogo from '../assets/openai.png';
import geminiLogo from '../assets/gemini.png';
import anthropicLogo from '../assets/anthropic.png';
import deepseekLogo from '../assets/deepseek.png';
import grokLogo from '../assets/grok.png';

const Hero = () => {
    const navigate = useNavigate();
    const logos = [
        { name: 'Meta', url: metaLogo },
        { name: 'OpenAI', url: openaiLogo },
        { name: 'Gemini', url: geminiLogo },
        { name: 'Anthropic', url: anthropicLogo },
        { name: 'DeepSeek', url: deepseekLogo },
        { name: 'Grok', url: grokLogo },
    ];

    return (
        <section style={heroStyle}>
            <div style={logoRowStyle}>
                {logos.map((logo, index) => (
                    <div
                        key={index}
                        style={{
                            ...logoCircleStyle,
                            animationDelay: `${index * 0.2}s`
                        }}
                        className="float-anim hover-lift"
                    >
                        <img src={logo.url} alt={logo.name} style={logoImgStyle} />
                    </div>
                ))}
            </div>

            <button
                style={startButtonStyle}
                className="premium-btn"
                onClick={() => navigate('/chat')}
            >
                Start
            </button>

            <style>
                {`
                .premium-btn {
                    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
                }
                .premium-btn:hover {
                    transform: scale(1.1) translateY(-5px);
                    box-shadow: 0 8px 25px rgba(21, 167, 224, 0.5) !important;
                    filter: brightness(1.1);
                }
                .premium-btn:active {
                    transform: scale(0.95);
                }

                @media (max-width: 600px) {
                    .premium-btn {
                        padding: 12px 60px !important;
                        font-size: 22px !important;
                    }
                    .float-anim {
                        width: 50px !important;
                        height: 50px !important;
                        padding: 8px !important;
                    }
                    section {
                        padding: 40px 15px !important;
                        gap: 30px !important;
                    }
                }
                                `}
            </style>
        </section >
    );
};

const heroStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '60px 20px',
    gap: '40px',
};

const logoRowStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '30px',
    flexWrap: 'wrap',
};

const logoCircleStyle = {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: '0 4px 10px var(--shadow-color)',
    backgroundColor: 'var(--white)', // Keep logos on white circles for visibility
    padding: '10px',
    border: '1px solid var(--border-color)',
};

const logoImgStyle = {
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain',
};

const startButtonStyle = {
    backgroundColor: 'transparent',
    color: 'var(--text-primary)',
    fontSize: '28px',
    padding: '12px 80px',
    borderRadius: '8px',
    boxShadow: '0 4px 4px var(--shadow-color)',
    fontWeight: 'bold',
    border: '2px solid var(--primary-accent)',
    cursor: 'pointer'
};

export default Hero;
