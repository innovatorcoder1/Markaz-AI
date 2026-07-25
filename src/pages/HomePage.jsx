import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import { Brain, Image as ImageIcon, FileText, BookOpen, Palette, Briefcase, Sparkles, Video, FileSearch, GraduationCap, Lightbulb, TrendingUp } from 'lucide-react';
import '../App.css';

import ParticlesBackground from '../components/ParticlesBackground';
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext';
import SEO from '../components/SEO';
import OfferBanner from '../components/OfferBanner';

import './HomePage.css';

const HomePage = () => {
    const navigate = useNavigate();
    // Services data...
    const services = [
        { title: 'AI Models', description: 'Chat, write, research', action: () => navigate('/chat') },
        { title: 'Image & Video', description: 'Create, edit, upscale', action: () => navigate('/image-generation') },
        { title: 'Documents', description: 'PDFChat, summarize, analyze', action: () => navigate('/analyze-documents') },
        { title: 'Courses', description: 'AI, Coding, Design' },
        { title: 'Canva', description: 'Logo, ppt, post', action: () => navigate('/canva') },
        { title: 'Career Counseling', description: 'Education, Job, Life', action: () => navigate('/career-development') },
    ];

    // Detailed sections data...
    const detailedSections = [
        // ... (data remains the same, assuming it's defined inside or outside, but let's keep the functional component structure clean)
        {
            id: 'ai-models',
            title: 'AI Models',
            icon: <Brain size={32} />,
            gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            description: 'Harness the power of cutting-edge AI models for intelligent conversations and content creation.',
            features: [
                { icon: <Sparkles size={18} />, text: 'ChatGPT, Gemini, Claude & more' },
                { icon: <Sparkles size={18} />, text: 'Real-time AI responses' },
                { icon: <Sparkles size={18} />, text: 'Multi-model comparison' },
                { icon: <Sparkles size={18} />, text: 'Context-aware conversations' }
            ]
        },
        {
            id: 'image-video',
            title: 'Image & Video',
            icon: <ImageIcon size={32} />,
            gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            description: 'Create stunning visuals and videos with AI-powered generation and editing tools.',
            features: [
                { icon: <Video size={18} />, text: 'AI image generation' },
                { icon: <Video size={18} />, text: 'Video creation & editing' },
                { icon: <Video size={18} />, text: 'Style transfer & upscaling' },
                { icon: <Video size={18} />, text: 'Professional quality output' }
            ]
        },
        {
            id: 'documents',
            title: 'Documents',
            icon: <FileText size={32} />,
            gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            description: 'Intelligent document analysis, generation, and management powered by AI.',
            features: [
                { icon: <FileSearch size={18} />, text: 'PDF chat & analysis' },
                { icon: <FileSearch size={18} />, text: 'Document summarization' },
                { icon: <FileSearch size={18} />, text: 'Auto-generate reports' },
                { icon: <FileSearch size={18} />, text: 'Smart content extraction' }
            ]
        },
        {
            id: 'courses',
            title: 'Courses',
            icon: <BookOpen size={32} />,
            gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            description: 'Access comprehensive learning resources across technical and non-technical domains.',
            features: [
                { icon: <GraduationCap size={18} />, text: 'AI & Machine Learning' },
                { icon: <GraduationCap size={18} />, text: 'Programming & Development' },
                { icon: <GraduationCap size={18} />, text: 'Design & Creative Arts' },
                { icon: <GraduationCap size={18} />, text: 'Business & Soft Skills' }
            ]
        },
        {
            id: 'canva',
            title: 'Canva',
            icon: <Palette size={32} />,
            gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            description: 'Design professional graphics, presentations, and social media content effortlessly.',
            features: [
                { icon: <Lightbulb size={18} />, text: 'Logo & brand design' },
                { icon: <Lightbulb size={18} />, text: 'Presentation creation' },
                { icon: <Lightbulb size={18} />, text: 'Social media posts' },
                { icon: <Lightbulb size={18} />, text: 'Marketing materials' }
            ]
        },
        {
            id: 'career',
            title: 'Career Counseling',
            icon: <Briefcase size={32} />,
            gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
            description: 'Get personalized guidance for your education, career path, and professional growth.',
            features: [
                { icon: <TrendingUp size={18} />, text: 'Career path planning' },
                { icon: <TrendingUp size={18} />, text: 'Education guidance' },
                { icon: <TrendingUp size={18} />, text: 'Job search assistance' },
                { icon: <TrendingUp size={18} />, text: 'Psychological counseling' }
            ]
        }
    ];

    const { theme } = useTheme();

    return (
        <div className="app-wrapper" style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--bg-main)' }}>
            <SEO title="Best AI Platform" />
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

            <div style={{ position: 'relative', zIndex: 10 }}>
                <Header />
            </div>
            <main className="container" style={{ position: 'relative', zIndex: 1 }}>
                <Hero />
                <div className="services-grid">
                    {services.map((service, index) => (
                        <ServiceCard
                            key={index}
                            title={service.title}
                            description={service.description}
                            onClick={service.action}
                        />
                    ))}
                </div>

                {/* WhatsApp Floating Button */}
                <a
                    href="https://wa.me/923360000283"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={whatsappButtonStyle}
                    className="whatsapp-float hover-lift"
                    title="Chat with us on WhatsApp"
                >
                    <svg viewBox="0 0 24 24" width="32" height="32" fill="white">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                </a>

                {/* Featured Custom Agent Section */}
                <div style={featuredAgentContainerStyle} className="fade-in">
                    <div style={featuredAgentContentStyle}>
                        <div style={featuredAgentHeaderStyle}>
                            <div style={featuredAgentBadgeStyle}>
                                <Sparkles size={20} color="#fff" />
                                <span>NEW FEATURE</span>
                            </div>
                            <h2 style={featuredAgentTitleStyle}>Personal Custom Agent</h2>
                            <p style={featuredAgentDescStyle}>
                                Create your own specialized AI agent tailored to your workflow.
                                Train it with your data and define its unique personality.
                            </p>
                            <button
                                style={featuredAgentButtonStyle}
                                className="custom-agent-home-btn"
                                onClick={() => navigate('/custom-agent')}
                            >
                                Build Your Agent <Sparkles size={18} style={{ marginLeft: '8px' }} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* For Every Role & Every Need Section */}
                <div style={rolesSectionContainerStyle}>
                    <div style={rolesSectionHeaderStyle}>
                        <h2 style={rolesSectionTitleStyle}>
                            For Every Role & Every Need
                        </h2>
                        <p style={rolesSectionSubtitleStyle}>
                            Empowering professionals across industries with AI-driven solutions
                        </p>
                    </div>

                    <div style={rolesGridStyle}>
                        {/* Students */}
                        <div style={roleCardStyle} className="role-card">
                            <div style={{ ...roleCardGradientStyle, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                                <div style={roleIconWrapperStyle} className="role-icon">
                                    <GraduationCap size={40} color="#fff" />
                                </div>
                            </div>
                            <div style={roleCardContentStyle}>
                                <h3 style={roleCardTitleStyle}>Students</h3>
                                <p style={roleCardDescStyle}>Research, write essays, learn new concepts, and ace your exams with AI assistance.</p>
                                <div style={roleTagsStyle}>
                                    <span style={roleTagStyle}>📚 Study Help</span>
                                    <span style={roleTagStyle}>✍️ Essay Writing</span>
                                    <span style={roleTagStyle}>🎓 Exam Prep</span>
                                </div>
                            </div>
                        </div>

                        {/* Developers */}
                        <div style={roleCardStyle} className="role-card">
                            <div style={{ ...roleCardGradientStyle, background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
                                <div style={roleIconWrapperStyle} className="role-icon">
                                    <Brain size={40} color="#fff" />
                                </div>
                            </div>
                            <div style={roleCardContentStyle}>
                                <h3 style={roleCardTitleStyle}>Developers</h3>
                                <p style={roleCardDescStyle}>Debug code, generate documentation, learn frameworks, and boost productivity.</p>
                                <div style={roleTagsStyle}>
                                    <span style={roleTagStyle}>💻 Code Review</span>
                                    <span style={roleTagStyle}>🐛 Debugging</span>
                                    <span style={roleTagStyle}>📖 Documentation</span>
                                </div>
                            </div>
                        </div>

                        {/* Marketers */}
                        <div style={roleCardStyle} className="role-card">
                            <div style={{ ...roleCardGradientStyle, background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
                                <div style={roleIconWrapperStyle} className="role-icon">
                                    <TrendingUp size={40} color="#fff" />
                                </div>
                            </div>
                            <div style={roleCardContentStyle}>
                                <h3 style={roleCardTitleStyle}>Marketers</h3>
                                <p style={roleCardDescStyle}>Create campaigns, design visuals, write copy, and analyze market trends.</p>
                                <div style={roleTagsStyle}>
                                    <span style={roleTagStyle}>📊 Analytics</span>
                                    <span style={roleTagStyle}>🎨 Creative</span>
                                    <span style={roleTagStyle}>📝 Copywriting</span>
                                </div>
                            </div>
                        </div>

                        {/* Designers */}
                        <div style={roleCardStyle} className="role-card">
                            <div style={{ ...roleCardGradientStyle, background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
                                <div style={roleIconWrapperStyle} className="role-icon">
                                    <Palette size={40} color="#fff" />
                                </div>
                            </div>
                            <div style={roleCardContentStyle}>
                                <h3 style={roleCardTitleStyle}>Designers</h3>
                                <p style={roleCardDescStyle}>Generate ideas, create mockups, design logos, and bring visions to life.</p>
                                <div style={roleTagsStyle}>
                                    <span style={roleTagStyle}>🎨 UI/UX</span>
                                    <span style={roleTagStyle}>🖼️ Graphics</span>
                                    <span style={roleTagStyle}>✨ Branding</span>
                                </div>
                            </div>
                        </div>

                        {/* Business Professionals */}
                        <div style={roleCardStyle} className="role-card">
                            <div style={{ ...roleCardGradientStyle, background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }}>
                                <div style={roleIconWrapperStyle} className="role-icon">
                                    <Briefcase size={40} color="#fff" />
                                </div>
                            </div>
                            <div style={roleCardContentStyle}>
                                <h3 style={roleCardTitleStyle}>Business Pros</h3>
                                <p style={roleCardDescStyle}>Analyze data, create reports, automate workflows, and make informed decisions.</p>
                                <div style={roleTagsStyle}>
                                    <span style={roleTagStyle}>📈 Reports</span>
                                    <span style={roleTagStyle}>⚡ Automation</span>
                                    <span style={roleTagStyle}>💼 Strategy</span>
                                </div>
                            </div>
                        </div>

                        {/* Content Creators */}
                        <div style={roleCardStyle} className="role-card">
                            <div style={{ ...roleCardGradientStyle, background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' }}>
                                <div style={roleIconWrapperStyle} className="role-icon">
                                    <Sparkles size={40} color="#fff" />
                                </div>
                            </div>
                            <div style={roleCardContentStyle}>
                                <h3 style={roleCardTitleStyle}>Creators</h3>
                                <p style={roleCardDescStyle}>Produce videos, write scripts, edit content, and grow your audience.</p>
                                <div style={roleTagsStyle}>
                                    <span style={roleTagStyle}>🎬 Video</span>
                                    <span style={roleTagStyle}>📱 Social</span>
                                    <span style={roleTagStyle}>🎙️ Podcasts</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Pricing Comparison Section - Get All AI for the Price of One */}
                <div style={pricingComparisonContainerStyle}>
                    <div style={pricingComparisonContentStyle}>
                        <div style={pricingComparisonHeaderStyle}>
                            <h2 style={pricingComparisonTitleStyle}>
                                Get All AI for the Price of One
                            </h2>
                            <p style={pricingComparisonSubtitleStyle}>
                                Why pay for multiple AI subscriptions when you can access everything in one place?
                            </p>
                        </div>

                        <div style={comparisonGridStyle} className="comparison-grid">
                            {/* Individual Services Column */}
                            <div style={comparisonColumnStyle}>
                                <div style={comparisonColumnHeaderStyle}>
                                    <h3 style={comparisonColumnTitleStyle}>Individual Services</h3>
                                    <p style={comparisonColumnSubtitleStyle}>Paying separately</p>
                                </div>
                                <div style={priceBreakdownStyle}>
                                    <div style={priceItemStyle}>
                                        <span style={priceItemLabelStyle}>ChatGPT Plus</span>
                                        <span style={priceItemValueStyle}>$20/mo</span>
                                    </div>
                                    <div style={priceItemStyle}>
                                        <span style={priceItemLabelStyle}>Claude Pro</span>
                                        <span style={priceItemValueStyle}>$20/mo</span>
                                    </div>
                                    <div style={priceItemStyle}>
                                        <span style={priceItemLabelStyle}>Midjourney</span>
                                        <span style={priceItemValueStyle}>$30/mo</span>
                                    </div>
                                    <div style={priceItemStyle}>
                                        <span style={priceItemLabelStyle}>DALL-E Credits</span>
                                        <span style={priceItemValueStyle}>$15/mo</span>
                                    </div>
                                    <div style={priceItemStyle}>
                                        <span style={priceItemLabelStyle}>Gemini Advanced</span>
                                        <span style={priceItemValueStyle}>$20/mo</span>
                                    </div>
                                    <div style={priceItemStyle}>
                                        <span style={priceItemLabelStyle}>Canva Pro</span>
                                        <span style={priceItemValueStyle}>$13/mo</span>
                                    </div>
                                    <div style={totalSeparatorStyle}></div>
                                    <div style={totalPriceStyle}>
                                        <span style={totalLabelStyle}>Total Cost</span>
                                        <span style={totalValueOldStyle}>$118/month</span>
                                    </div>
                                </div>
                            </div>

                            {/* VS Divider */}
                            <div style={vsDividerStyle} className="vs-divider">
                                <div style={vsCircleStyle}>VS</div>
                            </div>

                            {/* Our Platform Column */}
                            <div style={{ ...comparisonColumnStyle, ...highlightColumnStyle }}>
                                <div style={comparisonColumnHeaderHighlightStyle}>
                                    <div style={{
                                        ...popularBadgeStyle,
                                        background: 'linear-gradient(135deg, #FFD700, #FF8C00)',
                                        boxShadow: '0 4px 15px rgba(255, 140, 0, 0.4)',
                                        animation: 'pulse 2s infinite'
                                    }}>☀️ SUMMER FLASH SALE</div>
                                    <h3 style={comparisonColumnTitleHighlightStyle}>Markaz AI</h3>
                                    <p style={comparisonColumnSubtitleHighlightStyle}>All-in-one platform</p>
                                </div>
                                <div style={priceBreakdownStyle}>
                                    <div style={allIncludedBoxStyle}>
                                        <div style={allIncludedHeaderStyle}>
                                            <Sparkles size={24} color="#00c972" />
                                            <span style={allIncludedTitleStyle}>Everything Included</span>
                                        </div>
                                        <ul style={allIncludedListStyle}>
                                            <li style={allIncludedItemStyle}>✓ All Premium AI Models</li>
                                            <li style={allIncludedItemStyle}>✓ Unlimited Image Generation</li>
                                            <li style={allIncludedItemStyle}>✓ Video Creation Tools</li>
                                            <li style={allIncludedItemStyle}>✓ Document Analysis</li>
                                            <li style={allIncludedItemStyle}>✓ Design Tools (Canva)</li>
                                            <li style={allIncludedItemStyle}>✓ Career Counseling</li>
                                            <li style={allIncludedItemStyle}>✓ Priority Support</li>
                                        </ul>
                                    </div>
                                    <div style={totalSeparatorStyle}></div>
                                    <div style={totalPriceStyle}>
                                        <span style={totalLabelStyle}>Your Price</span>
                                        <div style={{ textAlign: 'right' }}>
                                            <span style={totalValueNewStyle}>$11/month</span>
                                            <div style={{ fontSize: '12px', color: '#FFD700', fontWeight: '800', marginTop: '2px' }}>SAVE 40% (SUMMER SALE)</div>
                                        </div>
                                    </div>
                                    <div style={savingsBadgeStyle}>
                                        💰 Save $107/month ($1,284/year)
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div style={ctaButtonContainerStyle}>
                            <button
                                style={ctaButtonStyle}
                                className="enter-button"
                                onClick={() => navigate('/pricing')}
                            >
                                Get Started Now - Save 40% EXTRA
                            </button>
                        </div>
                    </div>
                </div>

                <div style={detailedSectionsTitleStyle}>
                    <h2 style={sectionMainTitleStyle}>Explore Our Services</h2>
                    <p style={sectionMainSubtitleStyle}>Discover the full potential of each service category</p>
                </div>

                <div style={sectionsContainerStyle}>
                    {detailedSections.map((section) => (
                        <div key={section.id} style={sectionCardStyle} className="section-card">
                            <div style={{ ...sectionHeaderStyle, background: section.gradient }}>
                                <div style={iconCircleStyle}>
                                    {section.icon}
                                </div>
                                <h3 style={sectionTitleStyle}>{section.title}</h3>
                            </div>
                            <div style={sectionBodyStyle}>
                                <p style={sectionDescriptionStyle}>{section.description}</p>
                                <div style={featuresListStyle}>
                                    {section.features.map((feature, idx) => (
                                        <div key={idx} style={featureItemStyle}>
                                            <span style={featureIconStyle}>{feature.icon}</span>
                                            <span style={featureTextStyle}>{feature.text}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main >
            <div style={{ position: 'relative', zIndex: 10 }}>
                <Footer />
            </div>

        </div >
    );
}

// Styles for animated background
const wavesContainerStyle = {
    position: 'fixed',
    bottom: 0,
    left: 0,
    width: '100%',
    zIndex: 0,
    opacity: 0.8
};

// Styles for new detailed sections
const detailedSectionsTitleStyle = {
    textAlign: 'center',
    marginTop: '60px',
    marginBottom: '40px'
};

const sectionMainTitleStyle = {
    fontSize: '36px',
    fontWeight: '800',
    color: 'var(--text-primary)',
    margin: '0 0 12px 0',
    letterSpacing: '-0.5px'
};

const sectionMainSubtitleStyle = {
    fontSize: '16px',
    color: '#94a3b8',
    margin: 0
};

const sectionsContainerStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
    marginBottom: '60px',
    padding: '10px 0'
};

const sectionCardStyle = {
    backgroundColor: 'var(--bg-card)',
    backdropFilter: 'blur(12px)',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 4px 12px var(--shadow-color)',
    border: '1px solid var(--border-color)',
    display: 'flex',
    flexDirection: 'row',
    minHeight: '200px'
};

const sectionHeaderStyle = {
    padding: '32px 24px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
    color: 'white',
    minWidth: '280px',
    flex: '0 0 280px'
};

const iconCircleStyle = {
    width: '64px',
    height: '64px',
    borderRadius: '16px',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(10px)'
};

const sectionTitleStyle = {
    fontSize: '24px',
    fontWeight: '700',
    margin: 0,
    textAlign: 'center'
};

const featuredAgentContainerStyle = {
    marginBottom: '80px',
    padding: '60px 40px',
    background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.1) 0%, rgba(0, 201, 114, 0.1) 100%)',
    borderRadius: '32px',
    border: '1px solid rgba(168, 85, 247, 0.2)',
    backdropFilter: 'blur(20px)',
    position: 'relative',
    overflow: 'hidden',
};

const featuredAgentContentStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
};

const featuredAgentHeaderStyle = {
    maxWidth: '600px',
};

const featuredAgentBadgeStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 16px',
    background: 'linear-gradient(135deg, var(--primary-accent), #a855f7)',
    borderRadius: '50px',
    color: '#fff',
    fontSize: '12px',
    fontWeight: '800',
    marginBottom: '24px',
    boxShadow: '0 4px 12px rgba(168, 85, 247, 0.3)',
};

const featuredAgentTitleStyle = {
    fontSize: '42px',
    fontWeight: '900',
    color: 'var(--text-primary)',
    marginBottom: '16px',
    letterSpacing: '-1px',
};

const featuredAgentDescStyle = {
    fontSize: '18px',
    color: 'var(--text-secondary)',
    marginBottom: '32px',
    lineHeight: '1.6',
};

const featuredAgentButtonStyle = {
    padding: '16px 40px',
    fontSize: '18px',
    fontWeight: '700',
    borderRadius: '50px',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    boxShadow: '0 10px 25px rgba(168, 85, 247, 0.3)',
};

const sectionBodyStyle = {
    padding: '32px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center'
};

const sectionDescriptionStyle = {
    fontSize: '15px',
    color: '#94a3b8',
    lineHeight: '1.6',
    marginBottom: '24px'
};

const featuresListStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px'
};

const featureItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '8px 0'
};

const featureIconStyle = {
    color: '#00c972',
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0
};

const featureTextStyle = {
    fontSize: '14px',
    color: '#e2e8f0',
    fontWeight: '500'
};

// Styles for "For Every Role & Every Need" Section
const rolesSectionContainerStyle = {
    marginTop: '80px',
    marginBottom: '80px',
    padding: '40px 20px',
    background: 'linear-gradient(180deg, rgba(168, 85, 247, 0.03) 0%, rgba(0, 201, 114, 0.03) 100%)',
    backdropFilter: 'blur(10px)',
    borderRadius: '24px',
    border: '1px solid rgba(168, 85, 247, 0.1)'
};

const rolesSectionHeaderStyle = {
    textAlign: 'center',
    marginBottom: '50px'
};

const rolesSectionTitleStyle = {
    fontSize: '48px',
    fontWeight: '900',
    background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 50%, #00c972 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '16px',
    letterSpacing: '-1px'
};

const rolesSectionSubtitleStyle = {
    fontSize: '18px',
    color: '#94a3b8',
    fontWeight: '500'
};

const rolesGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '30px',
    padding: '0 10px'
};

const roleCardStyle = {
    background: 'var(--bg-card)',
    backdropFilter: 'blur(8px)',
    borderRadius: '20px',
    overflow: 'hidden',
    border: '1px solid var(--border-color)',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: 'pointer'
};


const roleCardGradientStyle = {
    padding: '40px 30px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '140px',
    position: 'relative',
    overflow: 'hidden'
};

const roleIconWrapperStyle = {
    width: '80px',
    height: '80px',
    background: 'rgba(255, 255, 255, 0.2)',
    borderRadius: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s ease'
};

const roleCardContentStyle = {
    padding: '30px',
    background: 'transparent'
};

const roleCardTitleStyle = {
    fontSize: '24px',
    fontWeight: '700',
    color: '#fff',
    marginBottom: '12px'
};

const roleCardDescStyle = {
    fontSize: '14px',
    color: '#94a3b8',
    lineHeight: '1.6',
    marginBottom: '20px'
};

const roleTagsStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px'
};

const roleTagStyle = {
    fontSize: '12px',
    padding: '6px 12px',
    background: 'rgba(168, 85, 247, 0.1)',
    border: '1px solid rgba(168, 85, 247, 0.2)',
    borderRadius: '20px',
    color: '#e2e8f0',
    fontWeight: '500'
};

// Styles for Pricing Comparison Section
const pricingComparisonContainerStyle = {
    marginTop: '80px',
    marginBottom: '80px',
    padding: '60px 20px',
    background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.05) 0%, rgba(236, 72, 153, 0.05) 100%)',
    backdropFilter: 'blur(10px)',
    borderRadius: '32px',
    border: '2px solid rgba(168, 85, 247, 0.2)',
    position: 'relative',
    overflow: 'hidden'
};

const pricingComparisonContentStyle = {
    maxWidth: '1200px',
    margin: '0 auto'
};

const pricingComparisonHeaderStyle = {
    textAlign: 'center',
    marginBottom: '60px'
};

const pricingComparisonTitleStyle = {
    fontSize: '52px',
    fontWeight: '900',
    background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 50%, #f59e0b 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '16px',
    letterSpacing: '-1.5px'
};

const pricingComparisonSubtitleStyle = {
    fontSize: '20px',
    color: '#94a3b8',
    fontWeight: '500'
};

const comparisonGridStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr auto 1fr',
    gap: '40px',
    alignItems: 'start',
    marginBottom: '50px'
};

const comparisonColumnStyle = {
    background: 'rgba(30, 41, 59, 0.6)',
    backdropFilter: 'blur(12px)',
    borderRadius: '24px',
    overflow: 'hidden',
    border: '1px solid #334155'
};

const highlightColumnStyle = {
    border: '2px solid #00c972',
    boxShadow: '0 20px 60px rgba(0, 201, 114, 0.2)',
    transform: 'scale(1.02)'
};

const comparisonColumnHeaderStyle = {
    padding: '30px',
    background: 'linear-gradient(135deg, rgba(51, 65, 85, 0.8) 0%, rgba(30, 41, 59, 0.8) 100%)',
    textAlign: 'center'
};

const comparisonColumnHeaderHighlightStyle = {
    padding: '30px',
    background: 'linear-gradient(135deg, #00c972 0%, #00a85e 100%)',
    textAlign: 'center',
    position: 'relative'
};

const popularBadgeStyle = {
    display: 'inline-block',
    background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
    color: '#000',
    fontSize: '12px',
    fontWeight: '900',
    padding: '6px 16px',
    borderRadius: '20px',
    marginBottom: '16px',
    boxShadow: '0 4px 12px rgba(251, 191, 36, 0.4)',
    animation: 'pulse 2s infinite'
};

const comparisonColumnTitleStyle = {
    fontSize: '24px',
    fontWeight: '700',
    color: '#fff',
    marginBottom: '8px'
};

const comparisonColumnTitleHighlightStyle = {
    fontSize: '28px',
    fontWeight: '800',
    color: '#000',
    marginBottom: '8px'
};

const comparisonColumnSubtitleStyle = {
    fontSize: '14px',
    color: '#94a3b8'
};

const comparisonColumnSubtitleHighlightStyle = {
    fontSize: '14px',
    color: 'rgba(0, 0, 0, 0.7)',
    fontWeight: '600'
};

const priceBreakdownStyle = {
    padding: '30px'
};

const priceItemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 0',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
};

const priceItemLabelStyle = {
    fontSize: '15px',
    color: '#e2e8f0',
    fontWeight: '500'
};

const priceItemValueStyle = {
    fontSize: '16px',
    color: '#94a3b8',
    fontWeight: '600'
};

const totalSeparatorStyle = {
    height: '2px',
    background: 'linear-gradient(90deg, transparent, #00c972, transparent)',
    margin: '20px 0'
};

const totalPriceStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 0'
};

const totalLabelStyle = {
    fontSize: '18px',
    color: '#fff',
    fontWeight: '700'
};

const totalValueOldStyle = {
    fontSize: '32px',
    color: '#ef4444',
    fontWeight: '800'
};

const totalValueNewStyle = {
    fontSize: '40px',
    color: '#00c972',
    fontWeight: '900'
};

const vsDividerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: '100px'
};

const vsCircleStyle = {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #a855f7, #ec4899)',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
    fontWeight: '900',
    boxShadow: '0 8px 32px rgba(168, 85, 247, 0.4)'
};

const allIncludedBoxStyle = {
    background: 'rgba(0, 201, 114, 0.05)',
    border: '1px solid rgba(0, 201, 114, 0.2)',
    borderRadius: '16px',
    padding: '20px',
    marginBottom: '20px'
};

const allIncludedHeaderStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px'
};

const allIncludedTitleStyle = {
    fontSize: '18px',
    fontWeight: '700',
    color: '#00c972'
};

const allIncludedListStyle = {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
};

const allIncludedItemStyle = {
    fontSize: '14px',
    color: '#e2e8f0',
    fontWeight: '500',
    paddingLeft: '8px'
};

const savingsBadgeStyle = {
    background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
    color: '#000',
    fontSize: '16px',
    fontWeight: '800',
    padding: '12px 20px',
    borderRadius: '12px',
    textAlign: 'center',
    marginTop: '16px',
    boxShadow: '0 4px 20px rgba(251, 191, 36, 0.3)'
};

const ctaButtonContainerStyle = {
    textAlign: 'center',
    marginTop: '40px'
};

const ctaButtonStyle = {
    padding: '20px 50px',
    fontSize: '20px',
    fontWeight: '800',
    color: '#fff',
    background: 'linear-gradient(135deg, #00c972, #00a85e)',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    boxShadow: '0 10px 40px rgba(0, 201, 114, 0.3)',
    transition: 'all 0.3s ease',
    letterSpacing: '0.5px'
};

const whatsappButtonStyle = {
    position: 'fixed',
    bottom: '40px',
    right: '40px',
    width: '64px',
    height: '64px',
    backgroundColor: '#25D366',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 10px 25px rgba(37, 211, 102, 0.4)',
    zIndex: 1000,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textDecoration: 'none'
};

export default HomePage;


