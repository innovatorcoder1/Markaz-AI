import React from 'react';
import FeatureLayout from '../components/FeatureLayout';
import SEO from '../components/SEO';
import { Briefcase, TrendingUp, Target, Award, Rocket, CheckCircle } from 'lucide-react';

const CareerDevelopmentPage = () => {
    return (
        <FeatureLayout>
            <SEO title="Career Development" />

            {/* Header Section */}
            <div style={cardHeaderStyle} className="fade-in">
                <div style={headerIconCircleStyle}>
                    <Briefcase size={28} color="white" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <h1 style={headerTitleStyle}>Career Development</h1>
                        <Rocket size={20} color="#00c972" className="float-anim" />
                    </div>
                    <span style={headerSubtitleStyle}>Accelerate your professional growth and master your career path</span>
                </div>
            </div>

            <div className="feature-grid">
                {/* Roadmap Card */}
                <div style={glassCardStyle} className="slide-up feature-glass-card">
                    <h3 style={cardTitleStyle}>
                        <Target size={20} color="#3b00ff" />
                        Career Roadmap
                    </h3>
                    <div style={roadmapContainerStyle}>
                        <div style={roadmapItemStyle}>
                            <div style={dotStyle}><CheckCircle size={14} color="#00c972" fill="#00c97210" /></div>
                            <div style={roadmapTextContentStyle}>
                                <span style={roadmapItemTitleStyle}>Self-Assessment</span>
                                <p style={roadmapItemDescStyle}>Completed: Skills and interests audit</p>
                            </div>
                        </div>
                        <div style={roadmapLineStyle} />
                        <div style={roadmapItemStyle}>
                            <div style={dotStyle}><div style={activeDotStyle} /></div>
                            <div style={roadmapTextContentStyle}>
                                <span style={roadmapItemTitleStyle}>Skill Benchmarking</span>
                                <p style={roadmapItemDescStyle}>In Progress: Comparing against industry standards</p>
                            </div>
                        </div>
                        <div style={roadmapLineStyle} />
                        <div style={roadmapItemStyle}>
                            <div style={dotStyle}><div style={inactiveDotStyle} /></div>
                            <div style={roadmapTextContentStyle}>
                                <span style={roadmapItemTitleStyle}>Strategic Networking</span>
                                <p style={roadmapItemDescStyle}>Next: Connecting with industry leaders</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Industry Trends */}
                <div className="slide-up feature-glass-card-wide">
                    <h3 style={cardTitleStyle}>
                        <TrendingUp size={20} color="#3b00ff" />
                        Industry Trends Dashboard
                    </h3>
                    <div style={trendsContainerStyle}>
                        <div style={trendCardStyle}>
                            <span style={trendLabelStyle}>AI & Automation</span>
                            <span style={trendValueStyle}>+45% Demand</span>
                            <div style={trendProgressBarStyle}><div style={{ ...trendProgressStyle, width: '85%', backgroundColor: '#00c972' }} /></div>
                        </div>
                        <div style={trendCardStyle}>
                            <span style={trendLabelStyle}>Product Management</span>
                            <span style={trendValueStyle}>+22% Demand</span>
                            <div style={trendProgressBarStyle}><div style={{ ...trendProgressStyle, width: '60%', backgroundColor: '#3b00ff' }} /></div>
                        </div>
                        <div style={trendCardStyle}>
                            <span style={trendLabelStyle}>Bio-Technology</span>
                            <span style={trendValueStyle}>+38% Demand</span>
                            <div style={trendProgressBarStyle}><div style={{ ...trendProgressStyle, width: '75%', backgroundColor: '#ff0080' }} /></div>
                        </div>
                    </div>
                </div>

                {/* Awards & Badges */}
                <div className="slide-up feature-glass-card">
                    <h3 style={cardTitleStyle}>
                        <Award size={20} color="#3b00ff" />
                        Growth Milestones
                    </h3>
                    <div style={badgeContainerStyle}>
                        <div style={badgeStyle}>
                            <div style={badgeIconStyle}>🎓</div>
                            <span>Certfied Pro</span>
                        </div>
                        <div style={badgeStyle}>
                            <div style={badgeIconStyle}>🔥</div>
                            <span>Fast Learner</span>
                        </div>
                        <div style={badgeStyle}>
                            <div style={badgeIconStyle}>🚀</div>
                            <span>Future Leader</span>
                        </div>
                    </div>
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
                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-5px); }
                }
                .float-anim {
                    animation: float 3s ease-in-out infinite;
                }
                `}
            </style>
        </FeatureLayout>
    );
};

// Styles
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
    padding: '32px',
    backgroundColor: 'transparent',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
};

const cardHeaderStyle = {
    background: 'linear-gradient(135deg, #001f3f 0%, #083358 100%)',
    borderRadius: '24px',
    padding: '32px',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    boxShadow: '0 20px 40px rgba(0, 31, 63, 0.15)',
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
    color: '#94a3b8',
    marginTop: '4px',
};

const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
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

const glassCardWideStyle = {
    ...glassCardStyle,
    gridColumn: 'span 2',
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

const roadmapContainerStyle = {
    display: 'flex',
    flexDirection: 'column',
};

const roadmapItemStyle = {
    display: 'flex',
    gap: '16px',
    alignItems: 'flex-start',
};

const dotStyle = {
    width: '20px',
    display: 'flex',
    justifyContent: 'center',
    marginTop: '4px',
};

const activeDotStyle = {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    backgroundColor: '#3b00ff',
    boxShadow: '0 0 0 4px rgba(59, 0, 255, 0.1)',
};

const inactiveDotStyle = {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    backgroundColor: '#e2e8f0',
};

const roadmapLineStyle = {
    width: '2px',
    height: '24px',
    backgroundColor: '#f1f5f9',
    marginLeft: '9px',
};

const roadmapTextContentStyle = {
    display: 'flex',
    flexDirection: 'column',
};

const roadmapItemTitleStyle = {
    fontSize: '14px',
    fontWeight: '600',
    color: '#e2e8f0',
};

const roadmapItemDescStyle = {
    fontSize: '12px',
    color: '#94a3b8',
    margin: '2px 0 0 0',
};

const trendsContainerStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
};

const trendCardStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
};

const trendLabelStyle = {
    fontSize: '13px',
    fontWeight: '600',
    color: '#94a3b8',
};

const trendValueStyle = {
    fontSize: '12px',
    fontWeight: '700',
    color: '#e2e8f0',
};

const trendProgressBarStyle = {
    height: '6px',
    backgroundColor: '#f1f5f9',
    borderRadius: '3px',
    overflow: 'hidden',
};

const trendProgressStyle = {
    height: '100%',
    borderRadius: '3px',
};

const badgeContainerStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
};

const badgeStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    borderRadius: '16px',
    backgroundColor: '#0f172a',
    fontSize: '13px',
    fontWeight: '600',
    color: '#e2e8f0',
    border: '1px solid #1e293b',
};

const badgeIconStyle = {
    fontSize: '20px',
};

export default CareerDevelopmentPage;
