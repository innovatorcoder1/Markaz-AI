import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ParticlesBackground from '../components/ParticlesBackground';
import SEO from '../components/SEO';
import {
    Book,
    MessageSquare,
    Image as ImageIcon,
    Video,
    FileText,
    Users,
    Code,
    Shield,
    Zap,
    Briefcase,
    Sparkles,
    Cpu,
    Search,
    ChevronRight,
    ArrowRight
} from 'lucide-react';

// Brand Colors
const brandGreen = '#00c972';
const brandLightGreen = '#00ea87';
const brandCyan = '#15a7e0';
const brandPurple = 'rgba(168, 85, 247, 0.5)';
const brandGradient = 'linear-gradient(90deg, #00c972, #00ea87, #15a7e0)';

const DocumentationPage = () => {
    const [activeSection, setActiveSection] = useState('getting-started');

    const sections = [
        {
            id: 'getting-started',
            title: 'Getting Started',
            icon: <Zap size={20} />,
            content: (
                <div>
                    <h2 style={sectionTitleStyle}>Welcome to Markaz AI</h2>
                    <p style={paragraphStyle}>
                        Markaz AI is Pakistan's #1 artificial intelligence platform, bringing together the world's most advanced AI models into a single, seamless workflow. Whether you're a developer, creator, or business professional, Markaz AI provides the tools you need to amplify your productivity and creativity.
                    </p>

                    <h3 style={subTitleStyle}>Creating an Account</h3>
                    <p style={paragraphStyle}>
                        To get started, simply click the "Sign Up" button on the top right. You can register using your email address or through one of our supported social login providers. Once registered, you'll have access to our basic features and a starting balance of credits.
                    </p>

                    <h3 style={subTitleStyle}>Understanding Credits</h3>
                    <p style={paragraphStyle}>
                        Markaz AI operates on a credit-based system. Each AI operation (generating an image, starting a chat, analyzing a document) consumes a specific number of credits. You can track your remaining credits in the header section of your dashboard.
                    </p>
                </div>
            )
        },
        {
            id: 'ai-chat',
            title: 'AI Chat & Arena',
            icon: <MessageSquare size={20} />,
            content: (
                <div>
                    <h2 style={sectionTitleStyle}>AI Chat & Chat Arena</h2>
                    <p style={paragraphStyle}>
                        Our chat interface gives you access to the smartest Large Language Models (LLMs) currently available.
                    </p>
                    <ul style={listStyle}>
                        <li><strong>ChatGPT-4o:</strong> Optimized for speed and multi-modal intelligence.</li>
                        <li><strong>Claude 3.5 Sonnet:</strong> Excellent for coding and nuanced writing.</li>
                        <li><strong>Gemini 1.5 Pro:</strong> Massive context window for long documents.</li>
                        <li><strong>Grok 1.5:</strong> Real-time access to information and a unique personality.</li>
                    </ul>

                    <h3 style={subTitleStyle}>Chat Arena</h3>
                    <p style={paragraphStyle}>
                        The Chat Arena allows you to compare two models side-by-side. Enter your prompt once, and see how different AI engines respond. This is perfect for benchmarking and finding the right model for your specific task.
                    </p>
                </div>
            )
        },
        {
            id: 'visual-generation',
            title: 'Image & Video',
            icon: <ImageIcon size={20} />,
            content: (
                <div>
                    <h2 style={sectionTitleStyle}>Visual AI Generation</h2>
                    <p style={paragraphStyle}>
                        Transform your ideas into stunning visual content with our state-of-the-art generation tools.
                    </p>

                    <h3 style={subTitleStyle}>Image Generation</h3>
                    <p style={paragraphStyle}>
                        Access industry-leading diffusion models like DALL-E 3 and Midjourney v6. Simply describe what you want to see, and watch the AI bring it to life in high resolution.
                    </p>

                    <h3 style={subTitleStyle}>Video Generation</h3>
                    <p style={paragraphStyle}>
                        Generate cinematic videos from text prompts. Using powerful models like Sora and Runway, you can create professional-grade video content for social media, marketing, or personal projects in seconds.
                    </p>
                </div>
            )
        },
        {
            id: 'doc-tools',
            title: 'Document Tools',
            icon: <FileText size={20} />,
            content: (
                <div>
                    <h2 style={sectionTitleStyle}>Smart Document Tools</h2>
                    <p style={paragraphStyle}>
                        Markaz AI makes managing complex documents easy with specialized processing engines.
                    </p>

                    <h3 style={subTitleStyle}>Document Analysis (PDF Chat)</h3>
                    <p style={paragraphStyle}>
                        Upload any PDF or document and "chat" with it. Ask for summaries, extract key data points, or find specific information without reading hundreds of pages manually.
                    </p>

                    <h3 style={subTitleStyle}>Document Generation</h3>
                    <p style={paragraphStyle}>
                        Automate the creation of reports, articles, and technical documentation. Provide a few requirements, and our AI will structure and draft the complete document for you.
                    </p>
                </div>
            )
        },
        {
            id: 'custom-agents',
            title: 'Custom Agents',
            icon: <Sparkles size={20} />,
            content: (
                <div>
                    <h2 style={sectionTitleStyle}>Custom AI Agents</h2>
                    <p style={paragraphStyle}>
                        Take automation to the next level by building your own specialized AI agents. Unlike standard chat, Custom Agents are pre-configured with specific instructions, personalities, and data access.
                    </p>

                    <h3 style={subTitleStyle}>Popular Use Cases</h3>
                    <ul style={listStyle}>
                        <li><strong>SEO Automation:</strong> An agent dedicated to keyword research and content optimization.</li>
                        <li><strong>Social Media Manager:</strong> Tailored to your brand's voice for post scheduling and engagement.</li>
                        <li><strong>Customer Support:</strong> Trained on your specific product documentation to help users instantly.</li>
                    </ul>
                </div>
            )
        },
        {
            id: 'affiliate-program',
            title: 'Affiliate Program',
            icon: <Users size={20} />,
            content: (
                <div>
                    <h2 style={sectionTitleStyle}>Affiliate Program</h2>
                    <p style={paragraphStyle}>
                        Share Markaz AI with your network and earn substantial recurring commissions. We offer a tiered structure that rewards our most active partners.
                    </p>

                    <h3 style={subTitleStyle}>Commission Tiers</h3>
                    <ul style={listStyle}>
                        <li><strong>Starter:</strong> 20% recurring commission.</li>
                        <li><strong>Pro:</strong> 30% recurring commission (21+ referrals).</li>
                        <li><strong>Elite:</strong> 40% recurring commission (50+ referrals).</li>
                    </ul>

                    <p style={paragraphStyle}>
                        All partners get access to a 15-day cookie window and a dedicated dashboard to track clicks, signups, and earnings in real-time.
                    </p>
                </div>
            )
        },
        {
            id: 'developer-platform',
            title: 'Developer Platform',
            icon: <Code size={20} />,
            content: (
                <div>
                    <h2 style={sectionTitleStyle}>Developer & API Reference</h2>
                    <p style={paragraphStyle}>
                        Integrate Markaz AI's intelligence directly into your own applications. Our robust developer platform provides low-latency access to our entire suite of models.
                    </p>

                    <h3 style={subTitleStyle}>Authentication</h3>
                    <p style={paragraphStyle}>
                        All API requests must be authenticated using an API Key, which can be found in your account's Developer Settings.
                    </p>

                    <div style={codeBlockStyle}>
                        Authorization: Bearer YOUR_API_KEY
                    </div>

                    <p style={{ ...paragraphStyle, marginTop: '20px' }}>
                        For detailed endpoint documentation, please visit our <a href="/api-reference" style={{ color: brandGreen, textDecoration: 'none', fontWeight: 'bold' }}>Full API Reference</a>.
                    </p>
                </div>
            )
        }
    ];

    return (
        <div style={pageWrapperStyle}>
            <SEO title="Documentation" />
            <ParticlesBackground background="rgba(10, 10, 31, 0.95)" />
            <div style={{ position: 'relative', zIndex: 100 }}>
                <Header />
            </div>

            <main style={mainLayoutStyle}>
                {/* Header Section */}
                <div style={headerContainerStyle}>
                    <div style={badgeStyle}>
                        <Book size={14} fill={brandGreen} />
                        <span>DOCUMENTATION</span>
                    </div>
                    <h1 style={heroTitleStyle}>Mastering <span style={gradientTextStyle}>Markaz AI</span></h1>
                    <p style={heroSubtitleStyle}>
                        Everything you need to know about our features, APIs, and partner platform.
                    </p>
                </div>

                <div style={contentLayoutStyle}>
                    {/* Sidebar Navigation */}
                    <div style={sidebarStyle}>
                        <div style={sidebarTitleStyle}>Navigation</div>
                        {sections.map(section => (
                            <button
                                key={section.id}
                                style={{
                                    ...sidebarItemStyle,
                                    background: activeSection === section.id ? 'rgba(0, 201, 114, 0.1)' : 'transparent',
                                    color: activeSection === section.id ? brandGreen : '#94a3b8',
                                    borderColor: activeSection === section.id ? brandGreen : 'rgba(255, 255, 255, 0.05)'
                                }}
                                onClick={() => setActiveSection(section.id)}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    {section.icon}
                                    <span>{section.title}</span>
                                </div>
                                <ChevronRight size={16} />
                            </button>
                        ))}
                    </div>

                    {/* Main Content Area */}
                    <div style={contentAreaStyle}>
                        <div style={cardStyle}>
                            {sections.find(s => s.id === activeSection)?.content}
                        </div>

                        {/* Helpful Footer */}
                        <div style={helpfulFooterStyle}>
                            <div>
                                <h4 style={{ margin: '0 0 8px', color: 'white' }}>Still have questions?</h4>
                                <p style={{ margin: 0, color: '#94a3b8', fontSize: '14px' }}>Our support team is here to help you 24/7.</p>
                            </div>
                            <button style={supportButtonStyle} onClick={() => window.location.href = 'mailto:info@markazai.com'}>
                                Contact Support <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

// Styles
const pageWrapperStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#0f172a',
    color: 'white',
    fontFamily: "'Outfit', sans-serif"
};

const mainLayoutStyle = {
    flex: 1,
    padding: '160px 20px 80px',
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
    position: 'relative',
    zIndex: 1
};

const headerContainerStyle = {
    textAlign: 'center',
    marginBottom: '60px'
};

const badgeStyle = {
    background: 'rgba(0, 201, 114, 0.1)',
    padding: '8px 20px',
    borderRadius: '100px',
    fontSize: '12px',
    fontWeight: '800',
    color: brandGreen,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    border: `1px solid rgba(0, 201, 114, 0.3)`,
    marginBottom: '24px',
    letterSpacing: '0.1em'
};

const heroTitleStyle = {
    fontSize: '64px',
    fontWeight: '900',
    marginBottom: '20px',
    letterSpacing: '-0.02em',
    color: 'white',
    fontFamily: "'Outfit', sans-serif"
};

const gradientTextStyle = {
    background: brandGradient,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    display: 'inline-block'
};

const heroSubtitleStyle = {
    fontSize: '18px',
    color: '#94a3b8',
    maxWidth: '600px',
    margin: '0 auto',
    lineHeight: '1.6'
};

const contentLayoutStyle = {
    display: 'grid',
    gridTemplateColumns: '300px 1fr',
    gap: '40px'
};

const sidebarStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    position: 'sticky',
    top: '120px',
    height: 'fit-content'
};

const sidebarTitleStyle = {
    fontSize: '12px',
    fontWeight: '700',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    marginBottom: '12px',
    paddingLeft: '16px'
};

const sidebarItemStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 16px',
    borderRadius: '12px',
    border: '1px solid transparent',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    textAlign: 'left'
};

const contentAreaStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
};

const cardStyle = {
    background: 'rgba(30, 41, 59, 0.3)',
    borderRadius: '24px',
    padding: '48px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(20px)',
    minHeight: '600px'
};

const sectionTitleStyle = {
    fontSize: '32px',
    fontWeight: '800',
    marginBottom: '24px',
    color: 'white'
};

const subTitleStyle = {
    fontSize: '20px',
    fontWeight: '700',
    marginTop: '40px',
    marginBottom: '16px',
    color: '#cbd5e1'
};

const paragraphStyle = {
    fontSize: '16px',
    lineHeight: '1.8',
    color: '#94a3b8',
    marginBottom: '20px'
};

const listStyle = {
    fontSize: '16px',
    lineHeight: '1.8',
    color: '#94a3b8',
    paddingLeft: '20px',
    marginBottom: '24px'
};

const codeBlockStyle = {
    background: '#0a0a1f',
    padding: '16px 20px',
    borderRadius: '12px',
    border: `1px solid rgba(0, 201, 114, 0.3)`,
    fontFamily: 'monospace',
    fontSize: '14px',
    color: brandGreen
};

const helpfulFooterStyle = {
    background: 'linear-gradient(135deg, rgba(0, 201, 114, 0.1) 0%, rgba(30, 41, 59, 0.5) 100%)',
    borderRadius: '20px',
    padding: '32px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    border: `1px solid rgba(0, 201, 114, 0.2)`
};

const supportButtonStyle = {
    background: brandGreen,
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '12px',
    fontWeight: '700',
    fontSize: '15px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    transition: 'all 0.3s ease'
};

export default DocumentationPage;
