import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import FeatureLayout from '../components/FeatureLayout';
import SEO from '../components/SEO';
import SearchBar from '../components/SearchBar';
import VoiceAssistant from '../components/VoiceAssistant';
import { 
    Brain, Compass, Map, Send, Sparkles, Check, Copy, 
    RotateCcw, Volume2, ArrowRight, Star, Target, Flag, 
    Phone, PhoneCall, Zap, Shield, Heart, Smile, Award, TrendingUp, Anchor
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { runAI } from '../api/aiClient';

const sessionConfigs = {
    'career-clarity-session': {
        title: 'Career Clarity AI',
        subtitle: 'Navigate your professional future with AI-powered psychological guidance',
        icon: <Compass size={28} color="#fff" />,
        gradient: 'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)',
        systemPrompt: "You are a Professional Career Counselor and Psychologist. Your goal is to help the user discover their true career calling and provide a complete, actionable roadmap. Be empathetic, insightful, and professional. If you provide a roadmap, wrap it in [ROADMAP] ... [/ROADMAP] tags and use a structured format with titles and steps.",
        welcomeTitle: "Unlocking Your Career Potential",
        welcomeDesc: "Welcome to your personalized discovery session. Through psychological analysis and AI insights, we'll map out your professional future together.",
        accentColor: '#a855f7',
        suggestions: [
            "I want a complete career roadmap for my next 5 years.",
            "Help me identify my core professional strengths.",
            "I'm feeling stuck in my current role, what should I do?"
        ]
    },
    'stress-management': {
        title: 'Stress Relief Coach',
        subtitle: 'Manage workplace stress and prevent burnout with therapeutic techniques',
        icon: <Heart size={28} color="#fff" />,
        gradient: 'linear-gradient(135deg, #FF7F50 0%, #FF4500 100%)',
        systemPrompt: "You are a Specialist in Stress Management and Burnout Prevention. Your goal is to help the user identify stress triggers and provide a complete, actionable stress-relief roadmap. Be calming, supportive, and practical. If you provide a roadmap, wrap it in [ROADMAP] ... [/ROADMAP] tags.",
        welcomeTitle: "Finding Your Inner Calm",
        welcomeDesc: "Welcome. Let's work together to manage your stress and build a more balanced professional life. How are you feeling today?",
        accentColor: '#FF7F50',
        suggestions: [
            "Help me create a daily stress-management routine.",
            "I'm feeling burnt out, what are my first steps to recovery?",
            "How can I manage high-pressure situations at work?"
        ]
    },
    'goal-setting-workshop': {
        title: 'Goal Mastery AI',
        subtitle: 'Set and achieve ambitious career goals with psychological frameworks',
        icon: <Target size={28} color="#fff" />,
        gradient: 'linear-gradient(135deg, #00BFFF 0%, #1E90FF 100%)',
        systemPrompt: "You are an Expert in Goal Setting and Peak Performance. Your goal is to help the user set SMART goals and provide a complete, actionable achievement roadmap. Be motivating, structured, and strategic. If you provide a roadmap, wrap it in [ROADMAP] ... [/ROADMAP] tags.",
        welcomeTitle: "Turning Dreams into Reality",
        welcomeDesc: "Welcome to the Goal Mastery workshop. Let's define your vision and break it down into achievable milestones. What do you want to accomplish?",
        accentColor: '#00BFFF',
        suggestions: [
            "Help me set SMART goals for the next 6 months.",
            "I have a big dream but don't know how to break it down.",
            "How can I stay motivated to reach my long-term goals?"
        ]
    },
    'confidence-building': {
        title: 'Confidence Catalyst',
        subtitle: 'Build professional confidence and overcome imposter syndrome',
        icon: <Award size={28} color="#fff" />,
        gradient: 'linear-gradient(135deg, #9370DB 0%, #6A5ACD 100%)',
        systemPrompt: "You are a Specialist in Professional Confidence and Self-Esteem. Your goal is to help the user build confidence and provide a complete, actionable self-assurance roadmap. Be empowering, encouraging, and bold. If you provide a roadmap, wrap it in [ROADMAP] ... [/ROADMAP] tags.",
        welcomeTitle: "Step into Your Power",
        welcomeDesc: "Welcome. It's time to recognize your worth and project confidence in every professional interaction. What's holding you back?",
        accentColor: '#9370DB',
        suggestions: [
            "How can I overcome imposter syndrome in my new role?",
            "Help me prepare for a high-stakes presentation with confidence.",
            "Give me a roadmap to build long-term professional self-esteem."
        ]
    },
    'growth-mindset': {
        title: 'Mindset Transformer',
        subtitle: 'Develop a mindset that embraces challenges and continuous learning',
        icon: <TrendingUp size={28} color="#fff" />,
        gradient: 'linear-gradient(135deg, #00FA9A 0%, #2E8B57 100%)',
        systemPrompt: "You are an Expert in Growth Mindset and Learning Psychology. Your goal is to help the user transition from a fixed to a growth mindset and provide a complete mindset-shift roadmap. Be inspiring, educational, and growth-oriented. If you provide a roadmap, wrap it in [ROADMAP] ... [/ROADMAP] tags.",
        welcomeTitle: "Embracing the Journey of Growth",
        welcomeDesc: "Welcome to the Mindset Transformation session. Let's learn to see challenges as opportunities and failures as lessons. Ready to grow?",
        accentColor: '#00FA9A',
        suggestions: [
            "How can I develop a growth mindset towards feedback?",
            "Help me reframe my fear of failure into a learning opportunity.",
            "Give me a daily roadmap for mindset transformation."
        ]
    },
    'work-life-balance': {
        title: 'Life Harmony AI',
        subtitle: 'Find the perfect balance between career ambitions and personal well-being',
        icon: <Smile size={28} color="#fff" />,
        gradient: 'linear-gradient(135deg, #9ACD32 0%, #556B2F 100%)',
        systemPrompt: "You are a Specialist in Work-Life Balance and Life Harmony. Your goal is to help the user set boundaries and provide a complete, actionable balance roadmap. Be holistic, mindful, and balanced. If you provide a roadmap, wrap it in [ROADMAP] ... [/ROADMAP] tags.",
        welcomeTitle: "Finding Your Perfect Harmony",
        welcomeDesc: "Welcome. Let's design a life where your career supports your happiness, and your well-being fuels your success. What does balance look like to you?",
        accentColor: '#9ACD32',
        suggestions: [
            "How can I set better boundaries between work and home?",
            "Help me design a productive yet balanced weekly schedule.",
            "I feel like work is taking over my life, give me a recovery roadmap."
        ]
    }
};

const PsychologicalSessionPage = () => {
    const { type } = useParams();
    const navigate = useNavigate();
    const config = sessionConfigs[type] || sessionConfigs['career-clarity-session'];
    
    const { user, setCredits, updatePlan, checkCredits } = useAuth();
    const [messages, setMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [roadmap, setRoadmap] = useState(null);
    const [activeTab, setActiveTab] = useState('chat');
    const [isVoiceAssistantOpen, setIsVoiceAssistantOpen] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async (query) => {
        if (!query.trim()) return;

        const userMessage = { role: 'user', content: query };
        setMessages(prev => [...prev, userMessage]);
        setIsTyping(true);

        const aiMessagePlaceholder = { role: 'assistant', content: '', id: Date.now() };
        setMessages(prev => [...prev, aiMessagePlaceholder]);

        try {
            const aiResponse = await runAI({
                model: 'gpt-4o',
                prompt: query,
                system_prompt: config.systemPrompt,
                type: 'text',
                onStream: (accumulated) => {
                    setMessages(prev => {
                        const newMsgs = [...prev];
                        if (newMsgs.length > 0) {
                            newMsgs[newMsgs.length - 1].content = accumulated;
                        }
                        return newMsgs;
                    });
                },
                onCreditUpdate: setCredits,
                onPlanUpdate: updatePlan
            });

            const content = aiResponse.output || aiResponse.content || '';
            const roadmapMatch = content.match(/\[ROADMAP\]([\s\S]*?)\[\/ROADMAP\]/);
            if (roadmapMatch) {
                parseRoadmap(roadmapMatch[1].trim());
            }

            checkCredits();
        } catch (error) {
            console.error('Session Error:', error);
            setMessages(prev => {
                const newMsgs = [...prev];
                if (newMsgs.length > 0) {
                    newMsgs[newMsgs.length - 1].content = `Error: ${error.message}`;
                }
                return newMsgs;
            });
        } finally {
            setIsTyping(false);
        }
    };

    const parseRoadmap = (content) => {
        const lines = content.split('\n').filter(line => line.trim());
        const steps = lines.map((line, index) => {
            const titleMatch = line.match(/^[\d\.\-\s]*(.*)/);
            return { id: index + 1, title: titleMatch ? titleMatch[1] : line };
        });
        if (steps.length > 0) setRoadmap(steps);
    };

    return (
        <FeatureLayout disableScroll={true} disablePadding={true}>
            <SEO title={config.title} />
            
            <div style={containerStyle}>
                <div style={headerStyle}>
                    <div style={headerContentStyle}>
                        <div style={{...iconContainerStyle, background: config.gradient}}>
                            {config.icon}
                        </div>
                        <div>
                            <h1 style={titleStyle}>{config.title}</h1>
                            <div style={statusBadgeContainerStyle}>
                                <div style={{...pulseDotStyle, backgroundColor: config.accentColor, boxShadow: `0 0 8px ${config.accentColor}`}} />
                                <span style={statusTextStyle}>Live Psychological Guidance</span>
                            </div>
                        </div>
                    </div>

                    <div style={tabContainerStyle}>
                        <button 
                            style={{...tabButtonStyle, ...(activeTab === 'chat' ? {...activeTabStyle, color: config.accentColor, background: `${config.accentColor}15`} : {})}}
                            onClick={() => setActiveTab('chat')}
                        >
                            <Sparkles size={18} /> Chatbot
                        </button>
                        <button 
                            style={{...tabButtonStyle, ...(activeTab === 'roadmap' ? {...activeTabStyle, color: config.accentColor, background: `${config.accentColor}15`} : {}), opacity: roadmap ? 1 : 0.5}}
                            onClick={() => roadmap && setActiveTab('roadmap')}
                        >
                            <Map size={18} /> Roadmap
                        </button>
                        <div style={dividerStyle} />
                        <button 
                            style={{...callButtonStyle, background: config.gradient}}
                            onClick={() => setIsVoiceAssistantOpen(true)}
                            className="call-btn-pulse"
                        >
                            <PhoneCall size={18} /> Start Call
                        </button>
                    </div>
                </div>

                <div style={contentAreaStyle}>
                    {activeTab === 'chat' ? (
                        <div style={chatWrapperStyle}>
                            <div style={messageListStyle}>
                                {messages.length === 0 && (
                                    <div style={welcomeAreaStyle}>
                                        <div style={{...glowCircleStyle, background: `radial-gradient(circle, ${config.accentColor}10 0%, transparent 70%)`}} />
                                        <div style={welcomeContentStyle}>
                                            <div style={brainIconStyle}>
                                                {React.cloneElement(config.icon, { size: 64, color: config.accentColor })}
                                            </div>
                                            <h2 style={welcomeTitleStyle}>{config.welcomeTitle}</h2>
                                            <p style={welcomeDescStyle}>{config.welcomeDesc}</p>
                                            
                                            <div style={actionCardsStyle}>
                                                {config.suggestions.map((s, i) => (
                                                    <div key={i} style={actionCardStyle} className="action-card" onClick={() => handleSendMessage(s)}>
                                                        <div style={actionIconStyle}>{React.cloneElement(config.icon, { size: 24, color: config.accentColor })}</div>
                                                        <h3 style={{fontSize: '14px', marginBottom: '8px'}}>{s}</h3>
                                                        <p style={{fontSize: '12px', color: '#64748b'}}>Quick action</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                                
                                {messages.map((msg, idx) => (
                                    <div key={idx} style={msg.role === 'user' ? userMsgRowStyle : aiMsgRowStyle}>
                                        <div style={msg.role === 'user' ? {...userBubbleStyle, background: config.gradient} : aiBubbleStyle}>
                                            <div className="markdown-content">
                                                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                    {msg.content || (isTyping && idx === messages.length - 1 ? 'Gathering insights...' : '')}
                                                </ReactMarkdown>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <div ref={messagesEndRef} />
                            </div>
                            
                            <div style={inputAreaStyle}>
                                <SearchBar 
                                    onSendMessage={handleSendMessage}
                                    placeholder={`Talk to your ${config.title}...`}
                                    onVoiceAssistantClick={() => setIsVoiceAssistantOpen(true)}
                                />
                            </div>
                        </div>
                    ) : (
                        <div style={roadmapContainerStyle}>
                            <div style={roadmapHeaderStyle}>
                                <h2 style={roadmapTitleMainStyle}>Your Growth Journey</h2>
                                <p style={roadmapSubtitleStyle}>{config.subtitle}</p>
                            </div>
                            
                            <div style={timelineStyle}>
                                {roadmap && roadmap.map((step, idx) => (
                                    <div key={step.id} style={timelineItemStyle} className="timeline-item">
                                        <div style={timelineMarkerStyle}>
                                            <div style={{...markerCircleStyle, background: config.gradient}}>
                                                {idx === 0 ? <Flag size={18} /> : idx === roadmap.length - 1 ? <Target size={18} /> : <Star size={18} />}
                                            </div>
                                            {idx < roadmap.length - 1 && <div style={{...markerLineStyle, background: `linear-gradient(to bottom, ${config.accentColor}, ${config.accentColor}05)`}} />}
                                        </div>
                                        <div style={timelineContentStyle}>
                                            <div style={{...stepBadgeStyle, background: `${config.accentColor}10`, color: config.accentColor}}>Step {step.id}</div>
                                            <h3 style={stepTitleMainStyle}>{step.title}</h3>
                                            <div style={stepFooterStyle}>
                                                <Check size={14} color="#10b981" />
                                                <span>Strategic Milestone</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            <button style={returnButtonStyle} onClick={() => setActiveTab('chat')}>
                                <ArrowRight size={18} style={{ transform: 'rotate(180deg)' }} /> Return to Conversation
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <VoiceAssistant 
                isOpen={isVoiceAssistantOpen}
                onClose={() => setIsVoiceAssistantOpen(false)}
            />

            <style>
                {`
                .markdown-content p { margin-bottom: 12px; line-height: 1.6; }
                .markdown-content p:last-child { margin-bottom: 0; }
                .markdown-content strong { color: ${config.accentColor}; }
                .markdown-content ul { margin-left: 20px; margin-bottom: 12px; }
                .markdown-content li { margin-bottom: 6px; }

                .timeline-item {
                    opacity: 0;
                    transform: translateY(20px);
                    animation: fadeInUp 0.5s forwards;
                }

                @keyframes fadeInUp {
                    to { opacity: 1; transform: translateY(0); }
                }

                ${roadmap ? roadmap.map((_, i) => `
                .timeline-item:nth-child(${i + 1}) { animation-delay: ${i * 0.1}s; }
                `).join('') : ''}

                .call-btn-pulse {
                    animation: callPulse 2s infinite;
                }

                @keyframes callPulse {
                    0% { box-shadow: 0 0 0 0 ${config.accentColor}40; }
                    70% { box-shadow: 0 0 0 10px ${config.accentColor}00; }
                    100% { box-shadow: 0 0 0 0 ${config.accentColor}00; }
                }

                .action-card:hover {
                    transform: translateY(-5px);
                    background: ${config.accentColor}10 !important;
                    border-color: ${config.accentColor}40 !important;
                }
                `}
            </style>
        </FeatureLayout>
    );
};

// Styles (mostly same as before, but keeping for completeness)
const containerStyle = { display: 'flex', flexDirection: 'column', height: '100%', background: '#0f172a', color: 'white', overflow: 'hidden' };
const headerStyle = { padding: '20px 40px', background: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10 };
const headerContentStyle = { display: 'flex', alignItems: 'center', gap: '16px' };
const iconContainerStyle = { width: '48px', height: '48px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 16px rgba(0,0,0,0.2)' };
const titleStyle = { fontSize: '20px', fontWeight: '800', margin: 0, letterSpacing: '-0.5px' };
const statusBadgeContainerStyle = { display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' };
const pulseDotStyle = { width: '8px', height: '8px', borderRadius: '50%' };
const statusTextStyle = { fontSize: '12px', color: '#94a3b8', fontWeight: '600' };
const tabContainerStyle = { display: 'flex', gap: '8px', background: 'rgba(255, 255, 255, 0.03)', padding: '4px', borderRadius: '12px', alignItems: 'center' };
const tabButtonStyle = { padding: '8px 16px', borderRadius: '10px', border: 'none', background: 'transparent', color: '#94a3b8', fontSize: '13px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.3s ease' };
const activeTabStyle = { fontWeight: '800' };
const callButtonStyle = { padding: '8px 20px', borderRadius: '10px', border: 'none', color: 'white', fontSize: '13px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.3s ease' };
const dividerStyle = { width: '1px', height: '24px', background: 'rgba(255, 255, 255, 0.1)', margin: '0 4px' };
const contentAreaStyle = { flex: 1, overflow: 'hidden', position: 'relative' };
const chatWrapperStyle = { height: '100%', display: 'flex', flexDirection: 'column' };
const messageListStyle = { flex: 1, overflowY: 'auto', padding: '40px', display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '1000px', margin: '0 auto', width: '100%' };
const welcomeAreaStyle = { position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 0', minHeight: '400px' };
const glowCircleStyle = { position: 'absolute', width: '400px', height: '400px', filter: 'blur(40px)', zIndex: 0 };
const welcomeContentStyle = { position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '700px' };
const brainIconStyle = { marginBottom: '32px' };
const welcomeTitleStyle = { fontSize: '36px', fontWeight: '900', marginBottom: '20px', background: 'linear-gradient(135deg, #fff 0%, #94a3b8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-1px' };
const welcomeDescStyle = { fontSize: '17px', color: '#94a3b8', lineHeight: '1.7', marginBottom: '48px' };
const actionCardsStyle = { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' };
const actionCardStyle = { background: 'rgba(30, 41, 59, 0.4)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '20px', padding: '24px', cursor: 'pointer', transition: 'all 0.3s ease', textAlign: 'left' };
const actionIconStyle = { width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' };
const userMsgRowStyle = { display: 'flex', justifyContent: 'flex-end' };
const aiMsgRowStyle = { display: 'flex', justifyContent: 'flex-start' };
const userBubbleStyle = { padding: '16px 24px', borderRadius: '24px 24px 4px 24px', maxWidth: '75%', fontSize: '15px', boxShadow: '0 10px 20px rgba(0, 0, 0, 0.2)', color: 'white' };
const aiBubbleStyle = { background: '#1e293b', padding: '20px 28px', borderRadius: '24px 24px 24px 4px', maxWidth: '85%', fontSize: '15px', border: '1px solid rgba(255, 255, 255, 0.05)', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' };
const inputAreaStyle = { padding: '0 40px 40px 40px', maxWidth: '1000px', margin: '0 auto', width: '100%' };
const roadmapContainerStyle = { height: '100%', overflowY: 'auto', padding: '60px 40px', maxWidth: '900px', margin: '0 auto' };
const roadmapHeaderStyle = { textAlign: 'center', marginBottom: '60px' };
const roadmapTitleMainStyle = { fontSize: '40px', fontWeight: '900', marginBottom: '12px', background: 'linear-gradient(135deg, #fff 0%, #94a3b8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' };
const roadmapSubtitleStyle = { fontSize: '16px', color: '#64748b', fontWeight: '500' };
const timelineStyle = { display: 'flex', flexDirection: 'column', gap: '32px', paddingLeft: '60px', position: 'relative' };
const timelineItemStyle = { display: 'flex', gap: '32px', position: 'relative' };
const timelineMarkerStyle = { position: 'absolute', left: '-60px', top: 0, bottom: 0, width: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' };
const markerCircleStyle = { width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2, boxShadow: '0 0 20px rgba(0,0,0,0.2)', color: 'white' };
const markerLineStyle = { width: '2px', flex: 1, margin: '4px 0' };
const timelineContentStyle = { background: 'rgba(30, 41, 59, 0.3)', borderRadius: '24px', padding: '30px', border: '1px solid rgba(255, 255, 255, 0.05)', flex: 1, transition: 'all 0.3s ease' };
const stepBadgeStyle = { display: 'inline-block', padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' };
const stepTitleMainStyle = { fontSize: '20px', fontWeight: '700', margin: '0 0 16px 0' };
const stepFooterStyle = { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#64748b', borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '16px' };
const returnButtonStyle = { display: 'flex', alignItems: 'center', gap: '12px', margin: '60px auto 0 auto', padding: '16px 32px', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.1)', background: 'transparent', color: 'white', fontSize: '15px', fontWeight: '700', cursor: 'pointer', transition: 'all 0.3s ease' };

export default PsychologicalSessionPage;
