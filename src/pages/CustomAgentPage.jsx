import React, { useState } from 'react';
import FeatureLayout from '../components/FeatureLayout';
import SEO from '../components/SEO';
import {
    Linkedin,
    MessageCircle,
    Instagram,
    Facebook,
    Mail,
    Search,
    Sparkles,
    ArrowRight,
    X,
    CheckCircle2
} from 'lucide-react';

import './CustomAgentPage.css';

const CustomAgentPage = () => {
    const [selectedAgent, setSelectedAgent] = useState(null);

    const agents = [
        {
            id: 'linkedin',
            name: 'LinkedIn Automation',
            description: 'Optimize your LinkedIn presence and outreach with AI-powered content strategy.',
            icon: <Linkedin size={28} />,
            color: '#0077b5',
            gradient: 'linear-gradient(135deg, #0077b5 0%, #00a0dc 100%)',
            solutions: [
                'Eliminates manual prospecting and cold messaging fatigue.',
                'Solves the problem of low response rates with AI personalization.',
                'Fixes inconsistent posting schedules that hurt visibility.',
                'Automates lead tracking to prevent potential clients from slipping through.'
            ],
            process: [
                'Audit your current profile and define target buyer personas.',
                'Configure AI models trained on your brand voice and industry.',
                'Set up automated outreach sequences with smart delay logic.',
                'Launch and optimize based on real-time conversion data.'
            ]
        },
        {
            id: 'whatsapp',
            name: 'WhatsApp Automation',
            description: 'Streamline your WhatsApp communication and customer support with intelligent bots.',
            icon: <MessageCircle size={28} />,
            color: '#25d366',
            gradient: 'linear-gradient(135deg, #25d366 0%, #128c7e 100%)',
            solutions: [
                'Reduces response time from hours to seconds for FAQs.',
                'Managed high volume inquiries without increasing headcount.',
                'Solves the problem of missed opportunities during off-hours.',
                'Organizes messy chat histories into actionable CRM data.'
            ],
            process: [
                'Map out customer journey and identify common pain points.',
                'Integrate with official WhatsApp API or secure sync protocols.',
                'Develop logic for automated replies and conditional routing.',
                'Connect with your internal CRM for seamless data flow.'
            ]
        },
        {
            id: 'instagram',
            name: 'Instagram Automation',
            description: 'Boost your Instagram engagement and visual storytelling through automated insights.',
            icon: <Instagram size={28} />,
            color: '#e4405f',
            gradient: 'linear-gradient(135deg, #833ab4 0%, #fd1d1d 50%, #fcb045 100%)',
            solutions: [
                'Fixes the "writer\'s block" for captions and content ideation.',
                'Automates repetitive engagement (likes/comments) to build community.',
                'Addresses dropping reach with data-driven posting times.',
                'Monitors competitor activity automatically for trend analysis.'
            ],
            process: [
                'Analyze your niche and competitor engagement strategies.',
                'Train AI on your visual aesthetic and brand messaging style.',
                'Deployment of scheduling and automated interaction systems.',
                'Bi-weekly analysis reports with automated strategy adjustments.'
            ]
        },
        {
            id: 'facebook',
            name: 'Facebook Automation',
            description: 'Manage and automate your Facebook marketing campaigns with precision targeting.',
            icon: <Facebook size={28} />,
            color: '#1877f2',
            gradient: 'linear-gradient(135deg, #1877f2 0%, #054ada 100%)',
            solutions: [
                'Reduces ad spend waste through automated audience pruning.',
                'Scales campaign management without additional marketing staff.',
                'Solves the problem of static creative fatigue with AI iterations.',
                'Simplifies complex cross-platform reporting into one dashboard.'
            ],
            process: [
                'Define clear campaign objectives and KPI benchmarks.',
                'Integrate Facebook Ads Manager with our proprietary AI engine.',
                'Set up rules-based scaling and automatic low-performer pausing.',
                'Continuous A/B testing controlled by machine learning loops.'
            ]
        },
        {
            id: 'email',
            name: 'Email Automation',
            description: 'Powerful tools for email campaigns, tracking, and personalized audience outreach.',
            icon: <Mail size={28} />,
            color: '#ea4335',
            gradient: 'linear-gradient(135deg, #ea4335 0%, #c5221f 100%)',
            solutions: [
                'Prevents emails from landing in spam through warm-up tech.',
                'Eliminates the need for manual follow-up reminders.',
                'Solves low click-through rates with AI subject line optimization.',
                'Segments lists dynamically based on real-time user behavior.'
            ],
            process: [
                'Set up dedicated subdomains and technical SPF/DKIM records.',
                'Design dynamic templates that adapt content for each recipient.',
                'Configure trigger-based workflows for laser-focused relevance.',
                'Implement robust tracking for heatmaps and conversion metrics.'
            ]
        },
        {
            id: 'seo',
            name: 'SEO Automation',
            description: 'Improve your search rankings and visibility with automated keyword and site analysis.',
            icon: <Search size={28} />,
            color: '#4285f4',
            gradient: 'linear-gradient(135deg, #4285f4 0%, #34a853 100%)',
            solutions: [
                'Fixes technical SEO errors before they hurt your ranking.',
                'Solves the problem of targeting the wrong (too difficult) keywords.',
                'Automates the tedious process of internal linking and meta updates.',
                'Keeps you ahead of Google algorithm updates automatically.'
            ],
            process: [
                'Perform deep-dive site crawl and technical infrastructure audit.',
                'Implement AI-driven keyword clusters and content gaps analysis.',
                'Deploy automated monitoring and auto-fix scripts for meta tags.',
                'Monthly growth roadmap generated by predictive AI modeling.'
            ]
        }
    ];

    return (
        <FeatureLayout>
            <SEO title="Custom Agents" />
            <div style={containerStyle} className="fade-in">
                <div style={headerSectionStyle}>
                    <div style={badgeStyle}>
                        <Sparkles size={14} />
                        <span>AI AUTOMATION HUB</span>
                    </div>
                    <h1 style={titleStyle}>Custom Agent Selection</h1>
                    <p style={subtitleStyle}>Select a specialized agent to automate your digital workflows.</p>
                </div>

                <div style={stackStyle}>
                    {agents.map((agent, index) => (
                        <div
                            key={agent.id}
                            style={{
                                ...cardWrapperStyle,
                                animationDelay: `${index * 0.1}s`
                            }}
                            className="agent-card-vertical"
                            onClick={() => setSelectedAgent(agent)}
                        >
                            <div style={cardStyle}>
                                <div style={{ ...iconBoxStyle, background: agent.gradient }}>
                                    {agent.icon}
                                </div>

                                <div style={textContentStyle}>
                                    <h3 style={agentNameStyle}>{agent.name}</h3>
                                    <p style={agentDescStyle}>{agent.description}</p>
                                </div>

                                <div style={actionAreaStyle}>
                                    <button style={{ ...exploreButtonStyle, color: agent.color }} className="explore-btn">
                                        <span>How it works</span>
                                        <ArrowRight size={18} />
                                    </button>
                                </div>

                                <div className="card-glow" style={{ ...glowStyle, background: agent.color }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Refined How it Works Modal */}
            {selectedAgent && (
                <div style={modalOverlayStyle} onClick={() => setSelectedAgent(null)}>
                    <div
                        style={modalContentStyle}
                        onClick={(e) => e.stopPropagation()}
                        className="modal-pop-in"
                    >
                        <button
                            style={closeButtonStyle}
                            onClick={() => setSelectedAgent(null)}
                        >
                            <X size={20} />
                        </button>

                        <div style={modalHeaderStyle}>
                            <div style={{ ...modalIconWrapperStyle, background: selectedAgent.gradient }}>
                                {selectedAgent.icon}
                            </div>
                            <div style={modalTitleSectionStyle}>
                                <h2 style={modalTitleStyle}>{selectedAgent.name}</h2>
                                <p style={modalSubtitleStyle}>Enterprise Automation Solution</p>
                            </div>
                        </div>

                        <div style={modalBodyStyle}>
                            <div style={modalGridStyle}>
                                <div style={modalColumnStyle}>
                                    <h3 style={sectionHeadingStyle}>
                                        <Sparkles size={18} style={{ color: selectedAgent.color }} />
                                        Problems We Solve
                                    </h3>
                                    <ul style={modalListStyle}>
                                        {selectedAgent.solutions.map((item, idx) => (
                                            <li key={idx} style={modalListItemStyle}>
                                                <div style={{ ...dotStyle, background: selectedAgent.color }} />
                                                <span style={listItemTextStyle}>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div style={modalColumnStyle}>
                                    <h3 style={sectionHeadingStyle}>
                                        <ArrowRight size={18} style={{ color: selectedAgent.color }} />
                                        Our Build Process
                                    </h3>
                                    <div style={processStepsStyle}>
                                        {selectedAgent.process.map((step, idx) => (
                                            <div key={idx} style={processItemStyle}>
                                                <div style={{ ...processNumStyle, border: `1px solid ${selectedAgent.color}`, color: selectedAgent.color }}>
                                                    {idx + 1}
                                                </div>
                                                <span style={processTextStyle}>{step}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div style={modalFooterStyle}>
                            <button
                                style={{ ...launchButtonStyle, background: selectedAgent.gradient }}
                                onClick={() => {
                                    alert(`Contacting team for ${selectedAgent.name} implementation...`);
                                    setSelectedAgent(null);
                                }}
                            >
                                Build Custom Automation for My Company
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </FeatureLayout>
    );
};

// Styles
const containerStyle = {
    padding: '60px 20px',
    maxWidth: '900px',
    margin: '0 auto',
};

const headerSectionStyle = {
    textAlign: 'center',
    marginBottom: '50px',
};

const badgeStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 14px',
    borderRadius: '30px',
    background: 'rgba(0, 201, 114, 0.1)',
    color: 'var(--primary-accent)',
    fontSize: '11px',
    fontWeight: '900',
    letterSpacing: '1.5px',
    marginBottom: '16px',
    border: '1px solid rgba(0, 201, 114, 0.2)',
    textTransform: 'uppercase',
};

const titleStyle = {
    fontSize: '42px',
    fontWeight: '900',
    color: 'var(--text-primary)',
    margin: '0 0 12px 0',
    letterSpacing: '-1.5px',
};

const subtitleStyle = {
    fontSize: '17px',
    color: 'var(--text-secondary)',
    margin: 0,
    opacity: 0.8,
};

const stackStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
};

const cardWrapperStyle = {
    width: '100%',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    borderRadius: '20px',
    backgroundColor: 'var(--bg-secondary)',
    border: '1px solid var(--border-color)',
    cursor: 'pointer',
    overflow: 'hidden',
    position: 'relative',
};

const cardStyle = {
    padding: '24px 30px',
    display: 'flex',
    alignItems: 'center',
    gap: '25px',
    position: 'relative',
    zIndex: 2,
};

const iconBoxStyle = {
    flexShrink: 0,
    width: '64px',
    height: '64px',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
};

const textContentStyle = {
    flex: 1,
};

const agentNameStyle = {
    fontSize: '20px',
    fontWeight: '750',
    color: 'var(--text-primary)',
    margin: '0 0 6px 0',
};

const agentDescStyle = {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
    margin: 0,
    maxWidth: '500px',
};

const actionAreaStyle = {
    flexShrink: 0,
};

const exploreButtonStyle = {
    background: 'transparent',
    border: '1px solid rgba(255,255,255,0.05)',
    padding: '10px 20px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '14px',
    fontWeight: '700',
    cursor: 'pointer',
};

const glowStyle = {
    position: 'absolute',
    top: '-50%',
    right: '-10%',
    width: '300px',
    height: '300px',
    borderRadius: '50%',
    filter: 'blur(80px)',
    opacity: 0,
    transition: 'all 0.6s ease',
    pointerEvents: 'none',
    zIndex: 1,
};

// Modal Styles
const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    backdropFilter: 'blur(10px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px',
};

const modalContentStyle = {
    backgroundColor: 'var(--bg-primary)',
    width: '100%',
    maxWidth: '750px',
    borderRadius: '24px',
    position: 'relative',
    border: '1px solid var(--border-color)',
    overflow: 'hidden',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
};

const closeButtonStyle = {
    position: 'absolute',
    top: '20px',
    right: '25px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: 'none',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
    zIndex: 10,
};

const modalHeaderStyle = {
    padding: '40px 40px 30px',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    background: 'linear-gradient(to bottom, rgba(255,255,255,0.03) 0%, transparent 100%)',
};

const modalIconWrapperStyle = {
    width: '70px',
    height: '70px',
    borderRadius: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
};

const modalTitleSectionStyle = {
    display: 'flex',
    flexDirection: 'column',
};

const modalTitleStyle = {
    fontSize: '28px',
    fontWeight: '800',
    color: 'var(--text-primary)',
    margin: 0,
    letterSpacing: '-1px',
};

const modalSubtitleStyle = {
    fontSize: '14px',
    color: 'var(--primary-accent)',
    fontWeight: '700',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    marginTop: '4px',
};

const modalBodyStyle = {
    padding: '0 40px 30px',
};

const modalGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '40px',
};

const modalColumnStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
};

const sectionHeadingStyle = {
    fontSize: '18px',
    fontWeight: '750',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    margin: '0 0 10px 0',
};

const modalListStyle = {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
};

const modalListItemStyle = {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
};

const dotStyle = {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    marginTop: '8px',
    flexShrink: 0,
};

const listItemTextStyle = {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
};

const processStepsStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
};

const processItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
};

const processNumStyle = {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '11px',
    fontWeight: '900',
    flexShrink: 0,
};

const processTextStyle = {
    fontSize: '14px',
    color: 'var(--text-primary)',
    fontWeight: '600',
};

const modalFooterStyle = {
    padding: '20px 40px 40px',
};

const launchButtonStyle = {
    width: '100%',
    padding: '16px',
    borderRadius: '16px',
    border: 'none',
    color: 'white',
    fontSize: '16px',
    fontWeight: '750',
    cursor: 'pointer',
    boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
    transition: 'all 0.3s ease',
};

export default CustomAgentPage;
