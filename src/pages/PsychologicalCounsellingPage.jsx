import React from 'react';
import { useNavigate } from 'react-router-dom';

import FeatureLayout from '../components/FeatureLayout';
import SEO from '../components/SEO';
import { Brain, Heart, Zap, Shield, Sparkles, Smile, Target, Award, TrendingUp, ArrowUpRight } from 'lucide-react';

const mentalWellnessTools = [
    {
        title: 'Career Clarity Session',
        description: 'Discover your true career calling through guided self-reflection',
        icon: <Brain size={24} color="#fff" />,
        iconBg: 'linear-gradient(135deg, #FF69B4 0%, #D02090 100%)',
    },
    {
        title: 'Stress Management',
        description: 'Learn techniques to manage workplace stress and anxiety',
        icon: <Heart size={24} color="#fff" />,
        iconBg: 'linear-gradient(135deg, #FF7F50 0%, #FF4500 100%)',
    },
    {
        title: 'Goal Setting Workshop',
        description: 'Set achievable career goals with psychological frameworks',
        icon: <Target size={24} color="#fff" />,
        iconBg: 'linear-gradient(135deg, #00BFFF 0%, #1E90FF 100%)',
    },
    {
        title: 'Confidence Building',
        description: 'Build professional confidence through proven methods',
        icon: <Award size={24} color="#fff" />,
        iconBg: 'linear-gradient(135deg, #9370DB 0%, #6A5ACD 100%)',
    },
    {
        title: 'Growth Mindset',
        description: 'Develop a mindset that embraces challenges and learning',
        icon: <TrendingUp size={24} color="#fff" />,
        iconBg: 'linear-gradient(135deg, #00FA9A 0%, #2E8B57 100%)',
    },
    {
        title: 'Work-Life Balance',
        description: 'Find harmony between career ambitions and personal well-being',
        icon: <Smile size={24} color="#fff" />,
        iconBg: 'linear-gradient(135deg, #9ACD32 0%, #556B2F 100%)',
    },
];

const PsychologicalCounsellingPage = () => {
    const navigate = useNavigate();

    const handleStartSession = (title) => {
        const type = title.toLowerCase().replace(/\s+/g, '-');
        navigate(`/psychological-session/${type}`);
    };

    return (

        <FeatureLayout>
            <SEO title="Psychological Counselling" />

            {/* Header Section */}
            <div style={cardHeaderStyle} className="fade-in">
                <div style={headerIconCircleStyle}>
                    <Brain size={28} color="white" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <h1 style={headerTitleStyle}>Psychological Career Counselling</h1>
                        <Heart size={20} color="#ff3b30" className="pulse-anim" />
                    </div>
                    <span style={headerSubtitleStyle}>Find harmony between your mental well-being and professional aspirations</span>
                </div>
            </div>

            <div className="feature-grid">

                {/* Mental Wellness Toolkit */}
                <div style={fullWidthCardStyle} className="slide-up">
                    <div style={toolkitContainerStyle}>
                        <div style={backgroundBlobStyle} />
                        <h2 style={sectionTitlePremiumStyle}>Mental Wellness Toolkit</h2>
                        <div style={mentalWellnessGridStyle}>
                            {mentalWellnessTools.map((tool, index) => (
                                <div key={index} style={wellnessCardPremiumStyle} className="wellness-card-premium">
                                    <div style={{
                                        ...wellnessIconStyle,
                                        background: tool.iconBg,
                                        boxShadow: `0 8px 20px ${(tool.iconBg.match(/#[0-9a-fA-F]{6}/) || ['#000000'])[0]}40`
                                    }}>
                                        {tool.icon}
                                    </div>
                                    <h3 style={wellnessTitleStyle}>{tool.title}</h3>
                                    <p style={wellnessDescStyle}>{tool.description}</p>
                                    <button 
                                        style={{ ...wellnessBtnPremiumStyle, '--btn-gradient': tool.iconBg }} 
                                        className="wellness-btn-premium"
                                        onClick={() => handleStartSession(tool.title)}
                                    >
                                        Start Session <ArrowUpRight size={18} />
                                    </button>

                                    <div className="card-glow" style={{ ...cardGlowStyle, background: tool.iconBg }} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Quick Quote */}
                <div className="slide-up feature-glass-card" style={{ gridColumn: 'span 3' }}>
                    <h3 style={cardTitleStyle}>Daily Reflection</h3>
                    <p style={quoteStyle}>"Your career is a marathon, not a sprint. Your mind is your greatest asset in this journey."</p>
                    <span style={quoteAuthorStyle}>— Dr. Sarah Chen, Psychologist</span>
                </div>
            </div>

            <style>
                {`
                .fade-in {
                    animation: fadeIn 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
                }
                .slide-up {
                    animation: slideUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
                    opacity: 0;
                    transform: translateY(30px);
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes slideUp {
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes pulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.1); }
                    100% { transform: scale(1); }
                }
                .pulse-anim {
                    animation: pulse 2s ease-in-out infinite;
                }
                .wellness-card-premium {
                    position: relative;
                    overflow: hidden;
                    transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
                }
                .wellness-card-premium:hover {
                    transform: translateY(-12px) scale(1.02);
                    border-color: rgba(255, 255, 255, 0.3) !important;
                    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4) !important;
                }
                .wellness-card-premium:hover .card-glow {
                    opacity: 0.15;
                    transform: scale(1.2);
                }
                .wellness-btn-premium {
                    background: transparent;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    color: white;
                    padding: 12px 24px;
                    border-radius: 50px;
                    font-weight: 700;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    transition: all 0.3s ease;
                    margin-top: auto;
                    width: fit-content;
                }
                .wellness-card-premium:hover .wellness-btn-premium {
                    background: var(--btn-gradient);
                    border-color: transparent;
                    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
                    padding-right: 32px;
                }
                @keyframes float {
                    0%, 100% { transform: translate(0, 0); }
                    50% { transform: translate(-20px, 30px); }
                }
                `}
            </style>
        </FeatureLayout>
    );
};

// Styles
const cardHeaderStyle = {
    background: 'linear-gradient(135deg, #1e1e1e 0%, #4a148c 100%)',
    borderRadius: '24px',
    padding: '32px',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    boxShadow: '0 20px 40px rgba(74, 20, 140, 0.15)',
};

const headerIconCircleStyle = {
    width: '64px',
    height: '64px',
    borderRadius: '20px',
    backgroundColor: 'rgba(255,255,255,0.1)',
    backdropFilter: 'blur(10px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid rgba(255,255,255,0.2)',
};

const headerTitleStyle = {
    margin: 0,
    fontSize: '28px',
    fontWeight: '800',
    letterSpacing: '-1px',
};

const headerSubtitleStyle = {
    fontSize: '15px',
    color: '#e0e0e0',
    marginTop: '4px',
};

const glassCardStyle = {
    backgroundColor: '#1e293b',
    borderRadius: '24px',
    padding: '24px',
    border: '1px solid #334155',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
};

const cardTitleStyle = {
    margin: 0,
    fontSize: '18px',
    fontWeight: '700',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
};

const assessmentBoxStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
};

const assessmentRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '14px',
    fontWeight: '600',
    color: '#94a3b8',
};

const ratingStyle = {
    display: 'flex',
    gap: '4px',
};

const starStyle = {
    width: '12px',
    height: '12px',
    borderRadius: '2px',
};

const actionButtonStyle = {
    marginTop: 'auto',
    padding: '12px',
    borderRadius: '12px',
    border: 'none',
    backgroundColor: '#ff3b3010',
    color: '#ff3b30',
    fontWeight: '700',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'all 0.2s ease',
};

const toolkitContainerStyle = {
    position: 'relative',
    padding: '40px 0',
};

const backgroundBlobStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '600px',
    height: '600px',
    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 70%)',
    filter: 'blur(80px)',
    zIndex: -1,
    animation: 'float 20s ease-in-out infinite',
};

const sectionTitlePremiumStyle = {
    fontSize: '48px',
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: '60px',
    background: 'linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '-2px',
};

const mentalWellnessGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
};

const wellnessCardPremiumStyle = {
    background: 'rgba(30, 41, 59, 0.4)',
    backdropFilter: 'blur(20px)',
    padding: '40px',
    borderRadius: '32px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    height: '100%',
};

const wellnessIconStyle = {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '8px',
};

const wellnessTitleStyle = {
    fontSize: '20px',
    fontWeight: '800',
    color: 'white',
    margin: 0,
};

const wellnessDescStyle = {
    fontSize: '14px',
    color: '#94a3b8',
    lineHeight: '1.6',
    margin: 0,
};

const wellnessBtnPremiumStyle = {
    // Variable handled in className
};

const cardGlowStyle = {
    position: 'absolute',
    top: '-50%',
    left: '-50%',
    width: '200%',
    height: '200%',
    filter: 'blur(50px)',
    zIndex: -1,
    opacity: 0,
    transition: 'all 0.6s ease',
    pointerEvents: 'none',
};

const fullWidthCardStyle = {
    gridColumn: 'span 3',
    backgroundColor: 'transparent',
    padding: '24px 0',
};

const quoteStyle = {
    fontSize: '16px',
    fontStyle: 'italic',
    color: '#e2e8f0',
    lineHeight: '1.6',
    margin: 0,
};

const quoteAuthorStyle = {
    fontSize: '13px',
    fontWeight: '700',
    color: '#ff3b30',
};

export default PsychologicalCounsellingPage;