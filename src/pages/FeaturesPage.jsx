import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import ParticlesBackground from '../components/ParticlesBackground';
import SEO from '../components/SEO';
import OfferBanner from '../components/OfferBanner';
import { MessageSquare, Image, FileText, Video, Zap, Star, Sparkles, Users } from 'lucide-react';

const FeaturesPage = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#0f172a', fontFamily: 'Inter, sans-serif' }}>
            <SEO title="Features" />
            <OfferBanner />
            <ParticlesBackground background="rgba(15, 23, 42, 0.9)" />
            <div style={{ position: 'relative', zIndex: 10 }}>
                <Header />
            </div>

            <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 1, padding: '60px 20px' }}>

                {/* Hero Section */}
                <div style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '800px' }}>
                    <h1 className="hero-title" style={{
                        fontSize: '56px', fontWeight: '800', marginBottom: '24px', letterSpacing: '-0.02em',
                        background: 'linear-gradient(135deg, #fff 30%, #94a3b8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
                    }}>
                        Unlock the Power of <br />
                        <span style={{ background: 'linear-gradient(to right, #00c972, #00ea87)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Top-Tier AI Models</span>
                    </h1>
                    <p style={{ fontSize: '20px', color: '#94a3b8', lineHeight: '1.6' }}>
                        Experience the world's most advanced AI models integrated directly into your workflow for Chat, Image, Documents, and Video.
                    </p>
                </div>

                {/* Features Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '30px', width: '100%', maxWidth: '1200px' }}>

                    {/* AI Chat Card */}
                    <FeatureCard
                        icon={<MessageSquare size={32} color="#60a5fa" />}
                        title="AI Chat"
                        description="Engage in human-like conversations with the smartest LLMs available today."
                        gradient="linear-gradient(180deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.9) 100%)"
                        borderColor="#3b82f6"
                        models={[
                            { name: 'ChatGPT-4o', label: 'OpenAI', color: '#10a37f' },
                            { name: 'Gemini 1.5 Pro', label: 'Google', color: '#4285F4' },
                            { name: 'Claude 3.5 Sonnet', label: 'Anthropic', color: '#d97757' },
                            { name: 'Grok 1.5', label: 'xAI', color: '#fff' },
                            { name: 'Perplexity', label: 'Online', color: '#22bbaa' }
                        ]}
                    />

                    {/* Image Generation Card */}
                    <FeatureCard
                        icon={<Image size={32} color="#a855f7" />}
                        title="Image Generation"
                        description="Turn text into stunning visuals with state-of-the-art diffusion models."
                        gradient="linear-gradient(180deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.9) 100%)"
                        borderColor="#a855f7"
                        models={[
                            { name: 'DALL·E 3', label: 'OpenAI', color: '#10a37f' },
                            { name: 'Midjourney v6', label: 'Midjourney', color: '#fff' },
                            { name: 'Imagen 3', label: 'Google', color: '#4285F4' }
                        ]}
                    />

                    {/* Document Analysis Card */}
                    <FeatureCard
                        icon={<FileText size={32} color="#f59e0b" />}
                        title="Document Analysis"
                        description="Summarize, query, and extract insights from complex PDFs and docs."
                        gradient="linear-gradient(180deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.9) 100%)"
                        borderColor="#f59e0b"
                        models={[
                            { name: 'Claude 3 Opus', label: 'Anthropic', color: '#d97757' },
                            { name: 'GPT-4 Turbo', label: 'OpenAI', color: '#10a37f' },
                            { name: 'Gemini 1.5 Pro', label: 'Google', color: '#4285F4' }
                        ]}
                    />

                    {/* Video Creation Card */}
                    <FeatureCard
                        icon={<Video size={32} color="#ec4899" />}
                        title="Video Creation"
                        description="Generate cinematic videos from text prompts in seconds."
                        gradient="linear-gradient(180deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.9) 100%)"
                        borderColor="#ec4899"
                        models={[
                            { name: 'Sora', label: 'OpenAI', color: '#10a37f' },
                            { name: 'Runway Gen-3', label: 'Runway', color: '#fff' },
                            { name: 'Luma Dream Machine', label: 'Luma', color: '#ec4899' }
                        ]}
                    />

                    {/* Custom Agents Card */}
                    <FeatureCard
                        icon={<Sparkles size={32} color="#00c972" />}
                        title="Custom Agents"
                        description="Specialized AI agents tailored to automate your specific digital workflows."
                        gradient="linear-gradient(180deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.9) 100%)"
                        borderColor="#00c972"
                        models={[
                            { name: 'Social Media', label: 'Automation', color: '#0077b5' },
                            { name: 'Email & WhatsApp', label: 'Communication', color: '#25d366' },
                            { name: 'SEO & Growth', label: 'Marketing', color: '#4285f4' }
                        ]}
                    />

                    {/* Affiliate Program Card */}
                    <FeatureCard
                        icon={<Users size={32} color="#673de6" />}
                        title="Affiliate Program"
                        description="Partner with us and earn recurring commissions by sharing Markaz AI with your audience."
                        gradient="linear-gradient(180deg, rgba(103, 61, 230, 0.1) 0%, rgba(15, 23, 42, 0.9) 100%)"
                        borderColor="#673de6"
                        models={[
                            { name: 'Recurring Payouts', label: 'Income', color: '#673de6' },
                            { name: 'Tiered Bonuses', label: 'Growth', color: '#a389f4' },
                            { name: 'Marketing Assets', label: 'Support', color: '#15a7e0' }
                        ]}
                        link="/affiliate"
                    />

                </div>

            </main>

            <style>
                {`
                .hero-title {
                    text-shadow: 0 0 40px rgba(0, 201, 114, 0.1);
                }
                `}
            </style>
        </div>
    );
};

const FeatureCard = ({ icon, title, description, gradient, borderColor, models, link }) => {
    const navigate = useNavigate();

    return (
        <div style={{
            background: gradient,
            borderRadius: '24px',
            padding: '32px',
            border: '1px solid rgba(255,255,255,0.08)',
            position: 'relative',
            overflow: 'hidden',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            cursor: link ? 'pointer' : 'default'
        }}
            onClick={() => link && navigate(link)}
            onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.borderColor = borderColor;
                e.currentTarget.style.boxShadow = `0 20px 40px -10px ${borderColor}30`;
            }}
            onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                e.currentTarget.style.boxShadow = 'none';
            }}
        >
            <div style={{
                display: 'inline-flex', padding: '12px', borderRadius: '16px',
                background: `${borderColor}20`, marginBottom: '20px', border: `1px solid ${borderColor}40`
            }}>
                {icon}
            </div>
            <h3 style={{ fontSize: '24px', fontWeight: '700', color: 'white', marginBottom: '10px' }}>{title}</h3>
            <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: '1.6', marginBottom: '24px' }}>{description}</p>

            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' }}>
                <p style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', marginBottom: '12px', letterSpacing: '0.05em' }}>
                    Powered By
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {models.map((m, i) => (
                        <div key={i} style={{
                            display: 'flex', alignItems: 'center', gap: '6px',
                            background: 'rgba(255,255,255,0.05)', padding: '6px 10px', borderRadius: '8px',
                            border: '1px solid rgba(255,255,255,0.05)'
                        }}>
                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: m.color }}></div>
                            <span style={{ fontSize: '13px', color: '#e2e8f0', fontWeight: '500' }}>{m.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FeaturesPage;
