import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ParticlesBackground from '../components/ParticlesBackground';
import { useTheme } from '../context/ThemeContext';
import SEO from '../components/SEO';
import { blogPosts } from '../data/blogData';
import { ArrowLeft, Calendar, User, Clock, Share2, Facebook, Twitter, Linkedin, Link as LinkIcon } from 'lucide-react';

const BlogPostPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { theme } = useTheme();
    const post = blogPosts.find(p => p.id === id);

    if (!post) {
        return (
            <div className="app-wrapper" style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--bg-main)', color: 'white', fontFamily: 'Inter, sans-serif' }}>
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

                <main style={{ flex: 1, position: 'relative', zIndex: 10, textAlign: 'center', padding: '140px 20px' }}>
                    <h2 style={{ fontSize: '32px', marginBottom: '20px', fontWeight: '800' }}>Post Not Found</h2>
                    <p style={{ color: '#94a3b8', marginBottom: '30px' }}>The article you're looking for doesn't exist or has been moved.</p>
                    <button style={{ ...backBtnStyle, margin: '0 auto', background: '#00c972', color: 'white', padding: '12px 24px', borderRadius: '12px' }} onClick={() => navigate('/blog')}>
                        <ArrowLeft size={18} /> Back to Blog
                    </button>
                </main>

                <Footer />
            </div>
        );
    }

    const relatedPosts = blogPosts.filter(p => p.id !== post.id).slice(0, 2);

    return (
        <div className="app-wrapper" style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--bg-main)', color: 'white', fontFamily: 'Inter, sans-serif' }}>
            <SEO title="Blog Post" />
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

            <main style={{ flex: 1, position: 'relative', zIndex: 10, padding: '100px 0 140px' }}>
                <div style={containerStyle}>
                    {/* Breadcrumbs / Back */}
                    <button style={backBtnStyle} onClick={() => navigate('/blog')}>
                        <ArrowLeft size={18} /> Back to Blog
                    </button>

                    <div style={articleWrapperStyle}>
                        {/* Header */}
                        <header style={{ marginBottom: '40px' }}>
                            <div style={categoryBadgeStyle}>{post.category}</div>
                            <h1 style={titleStyle}>{post.title}</h1>
                            <div style={metaSectionStyle}>
                                <div style={authorCardStyle}>
                                    <div style={avatarStyle}><User size={20} /></div>
                                    <div>
                                        <div style={{ fontWeight: '700', fontSize: '15px' }}>{post.author}</div>
                                        <div style={{ color: '#94a3b8', fontSize: '13px' }}>Digital Strategist</div>
                                    </div>
                                </div>
                                <div style={metaGroupStyle}>
                                    <div style={metaItemStyle}><Calendar size={16} /> {post.date}</div>
                                    <div style={metaItemStyle}><Clock size={16} /> {post.readTime}</div>
                                </div>
                            </div>
                        </header>

                        {/* Feature Image */}
                        <div style={imageContainerStyle}>
                            <img src={post.image} alt={post.title} style={heroImageStyle} />
                        </div>

                        {/* Content */}
                        <div className="blog-content-rich" dangerouslySetInnerHTML={{ __html: post.content }} />

                        {/* Social Share */}
                        <div style={shareSectionStyle}>
                            <div style={{ fontWeight: '700', color: '#94a3b8' }}>Share this article:</div>
                            <div style={shareBtnsStyle}>
                                <button style={socialBtnStyle}><Twitter size={18} /></button>
                                <button style={socialBtnStyle}><Facebook size={18} /></button>
                                <button style={socialBtnStyle}><Linkedin size={18} /></button>
                                <button style={socialBtnStyle}><LinkIcon size={18} /></button>
                            </div>
                        </div>

                        {/* Related Posts */}
                        <div style={relatedSectionStyle}>
                            <h3 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '30px' }}>Related Articles</h3>
                            <div style={relatedGridStyle}>
                                {relatedPosts.map(rp => (
                                    <Link key={rp.id} to={`/blog/${rp.id}`} style={relatedCardStyle} className="related-card">
                                        <img src={rp.image} alt={rp.title} style={relatedImgStyle} />
                                        <div style={{ padding: '20px' }}>
                                            <h4 style={relatedTitleStyle}>{rp.title}</h4>
                                            <div style={{ color: '#00c972', fontSize: '14px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                Read Now <ArrowLeft size={16} style={{ transform: 'rotate(180deg)' }} />
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />

            <style>
                {`
                    .related-card {
                        transition: all 0.3s ease;
                        text-decoration: none;
                        color: white;
                    }
                    .related-card:hover {
                        transform: translateY(-5px);
                        background: rgba(255, 255, 255, 0.05);
                    }
                    .related-card:hover h4 {
                        color: #00c972;
                    }
                `}
            </style>
        </div>
    );
};

// Styles
const containerStyle = {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '0 20px'
};

const articleWrapperStyle = {
    marginTop: '40px'
};

const backBtnStyle = {
    background: 'none',
    border: 'none',
    color: '#94a3b8',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: '600',
    marginBottom: '20px',
    transition: 'color 0.2s',
    '&:hover': { color: '#00c972' }
};

const categoryBadgeStyle = {
    display: 'inline-block',
    background: '#00c972',
    color: 'white',
    padding: '6px 14px',
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: '800',
    marginBottom: '20px',
    textTransform: 'uppercase'
};

const titleStyle = {
    fontSize: 'clamp(32px, 5vw, 48px)',
    fontWeight: '900',
    lineHeight: '1.2',
    marginBottom: '30px',
    letterSpacing: '-0.02em'
};

const metaSectionStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '24px',
    paddingBottom: '30px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
};

const authorCardStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
};

const avatarStyle = {
    width: '44px',
    height: '44px',
    borderRadius: '12px',
    background: 'rgba(255, 255, 255, 0.05)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid rgba(255, 255, 255, 0.1)'
};

const metaGroupStyle = {
    display: 'flex',
    gap: '24px'
};

const metaItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    color: '#94a3b8'
};

const imageContainerStyle = {
    width: '100%',
    height: '500px',
    borderRadius: '32px',
    overflow: 'hidden',
    margin: '40px 0',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
};

const heroImageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
};

const shareSectionStyle = {
    marginTop: '60px',
    padding: '30px 0',
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
};

const shareBtnsStyle = {
    display: 'flex',
    gap: '12px'
};

const socialBtnStyle = {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    '&:hover': {
        background: '#00c972',
        borderColor: '#00c972'
    }
};

const relatedSectionStyle = {
    marginTop: '80px'
};

const relatedGridStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px'
};

const relatedCardStyle = {
    background: 'rgba(30, 41, 59, 0.5)',
    borderRadius: '24px',
    overflow: 'hidden',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    display: 'block'
};

const relatedImgStyle = {
    width: '100%',
    height: '160px',
    objectFit: 'cover'
};

const relatedTitleStyle = {
    fontSize: '18px',
    fontWeight: '700',
    marginBottom: '12px',
    lineHeight: '1.4'
};

const wavesContainerStyle = {
    position: 'fixed',
    bottom: 0,
    left: 0,
    width: '100%',
    zIndex: 0,
    opacity: 0.8
};

export default BlogPostPage;
