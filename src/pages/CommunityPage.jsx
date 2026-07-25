import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ParticlesBackground from '../components/ParticlesBackground';
import { useTheme } from '../context/ThemeContext';
import SEO from '../components/SEO';
import OfferBanner from '../components/OfferBanner';
import {
    Users,
    MessageCircle,
    ExternalLink,
    Code,
    Sparkles,
    Cpu,
    Globe,
    Share2
} from 'lucide-react';

const CommunityPage = () => {
    const { theme } = useTheme();

    const communities = [
        {
            category: "Developer Hubs",
            items: [
                {
                    name: "OpenAI Discord",
                    description: "Join over 500k developers building with GPT-4, DALL-E, and Sora.",
                    icon: <MessageCircle size={24} />,
                    link: "https://discord.gg/openai",
                    stats: "500k+ members",
                    color: "#74aa9c"
                },
                {
                    name: "Hugging Face",
                    description: "The home of open-source ML. Share models, datasets, and demo apps.",
                    icon: <Globe size={24} />,
                    link: "https://huggingface.co/",
                    stats: "The AI Hub",
                    color: "#ffbd2e"
                },
                {
                    name: "LangChain Community",
                    description: "Perfect for builders working on LLM-powered applications and agents.",
                    icon: <Code size={24} />,
                    link: "https://discord.gg/6adMQxSp",
                    stats: "Active Devs",
                    color: "#1c3c3c"
                }
            ]
        },
        {
            category: "Social & Discussion",
            items: [
                {
                    name: "r/ArtificialIntelligence",
                    description: "The largest Reddit community for general AI news and discussion.",
                    icon: <Share2 size={24} />,
                    link: "https://www.reddit.com/r/ArtificialIntelligence/",
                    stats: "1M+ members",
                    color: "#ff4500"
                },
                {
                    name: "AI & ML on LinkedIn",
                    description: "Professional network for AI researchers and industry experts.",
                    icon: <Users size={24} />,
                    link: "https://www.linkedin.com/groups/70212/",
                    stats: "Expert Network",
                    color: "#0a66c2"
                }
            ]
        },
        {
            category: "Innovation & Future",
            items: [
                {
                    name: "FutureTools",
                    description: "Matt Wolfe's curated directory of the newest AI tools and news.",
                    icon: <Sparkles size={24} />,
                    link: "https://www.futuretools.io/",
                    stats: "Updated Daily",
                    color: "#f43f5e"
                },
                {
                    name: "AI Alignment Forum",
                    description: "Deep technical discussions on AI safety and future alignment.",
                    icon: <Cpu size={24} />,
                    link: "https://www.alignmentforum.org/",
                    stats: "Research Focus",
                    color: "#8b5cf6"
                }
            ]
        }
    ];

    return (
        <div className="app-wrapper" style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--bg-main)', color: 'white', fontFamily: 'Inter, sans-serif' }}>
            <SEO title="Community" />
            <OfferBanner />
            <ParticlesBackground background={theme === 'dark' ? "rgba(15, 23, 42, 0.9)" : "rgba(248, 250, 252, 0.9)"} />

            {/* Wave Animation Background */}
            <div style={wavesContainerStyle}>
                <svg className="waves" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink"
                    viewBox="0 24 150 28" preserveAspectRatio="none" shapeRendering="auto">
                    <defs>
                        <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
                    </defs>
                    <g className="parallax">
                        <use xlinkHref="#gentle-wave" x="48" y="0" fill="rgba(0, 201, 114, 0.1)" />
                        <use xlinkHref="#gentle-wave" x="48" y="3" fill="rgba(0, 201, 114, 0.2)" />
                        <use xlinkHref="#gentle-wave" x="48" y="5" fill="rgba(0, 201, 114, 0.3)" />
                        <use xlinkHref="#gentle-wave" x="48" y="7" fill="rgba(255, 255, 255, 0.5)" />
                    </g>
                </svg>
            </div>

            <div style={{ position: 'relative', zIndex: 20 }}>
                <Header />
            </div>

            <main style={{ flex: 1, position: 'relative', zIndex: 10, padding: '120px 0 100px' }}>
                <div style={containerStyle}>
                    <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                        <div style={badgeStyle}>AI ECOSYSTEM</div>
                        <h1 style={heroTitleStyle}>Join the Global <span style={gradientTextStyle}>AI Community</span></h1>
                        <p style={heroSubtitleStyle}>
                            Connect with millions of developers, researchers, and AI enthusiasts across the world's most active platforms.
                        </p>
                    </div>

                    {communities.map((group, idx) => (GroupSection(group, idx)))}
                </div>
            </main>

            <Footer />

            <style>
                {`
                .community-card {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    cursor: pointer;
                    background: rgba(30, 41, 59, 0.4) !important;
                    backdrop-filter: blur(12px);
                }
                .community-card:hover {
                    transform: translateY(-8px);
                    border-color: rgba(0, 201, 114, 0.4) !important;
                    background: rgba(30, 41, 59, 0.6) !important;
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
                }
                .group-container {
                    margin-bottom: 60px;
                }
                .category-title {
                    font-size: 24px;
                    font-weight: 800;
                    margin-bottom: 30px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    color: #e2e8f0;
                }
                .category-title::after {
                    content: '';
                    flex: 1;
                    height: 1px;
                    background: linear-gradient(90deg, rgba(255,255,255,0.1), transparent);
                }
                `}
            </style>
        </div>
    );
};

const GroupSection = (group, idx) => (
    <div key={idx} className="group-container">
        <h2 className="category-title">
            {group.category}
        </h2>
        <div style={communityGridStyle}>
            {group.items.map((item, i) => (
                <a
                    key={i}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none' }}
                >
                    <div className="community-card" style={communityCardStyle}>
                        <div style={{ ...iconWrapperStyle, background: `${item.color}20`, color: item.color }}>
                            {item.icon}
                        </div>
                        <h3 style={cardNameStyle}>{item.name}</h3>
                        <p style={cardDescStyle}>{item.description}</p>
                        <div style={cardFooterStyle}>
                            <span style={statsBadgeStyle}>{item.stats}</span>
                            <span style={joinLinkStyle}>
                                Join <ExternalLink size={14} style={{ marginLeft: '4px' }} />
                            </span>
                        </div>
                    </div>
                </a>
            ))}
        </div>
    </div>
);

// Styles
const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px'
};

const badgeStyle = {
    display: 'inline-block',
    padding: '6px 16px',
    background: 'rgba(0, 201, 114, 0.1)',
    border: '1px solid rgba(0, 201, 114, 0.3)',
    borderRadius: '100px',
    color: '#00c972',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    marginBottom: '24px'
};

const heroTitleStyle = {
    fontSize: 'clamp(32px, 6vw, 60px)',
    fontWeight: '900',
    lineHeight: '1.1',
    marginBottom: '24px',
    letterSpacing: '-0.02em',
    color: 'white'
};

const gradientTextStyle = {
    background: 'linear-gradient(135deg, #00c972 0%, #00ea87 50%, #15a7e0 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
};

const heroSubtitleStyle = {
    fontSize: '18px',
    color: '#94a3b8',
    lineHeight: '1.6',
    maxWidth: '700px',
    margin: '0 auto'
};

const communityGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '24px'
};

const communityCardStyle = {
    padding: '32px',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    height: '100%',
    display: 'flex',
    flexDirection: 'column'
};

const iconWrapperStyle = {
    width: '56px',
    height: '56px',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '24px'
};

const cardNameStyle = {
    fontSize: '20px',
    fontWeight: '700',
    marginBottom: '12px',
    color: 'white'
};

const cardDescStyle = {
    fontSize: '15px',
    color: '#94a3b8',
    lineHeight: '1.5',
    marginBottom: '24px',
    flex: 1
};

const cardFooterStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
};

const statsBadgeStyle = {
    fontSize: '12px',
    fontWeight: '600',
    color: '#64748b',
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '4px 10px',
    borderRadius: '6px'
};

const joinLinkStyle = {
    fontSize: '14px',
    fontWeight: '700',
    color: '#00c972',
    display: 'flex',
    alignItems: 'center'
};

const wavesContainerStyle = {
    position: 'fixed',
    bottom: 0,
    left: 0,
    width: '100%',
    zIndex: 0,
    opacity: 0.8
};

export default CommunityPage;
