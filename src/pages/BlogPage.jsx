import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ParticlesBackground from '../components/ParticlesBackground';
import { useTheme } from '../context/ThemeContext';
import SEO from '../components/SEO';
import OfferBanner from '../components/OfferBanner';
import { blogPosts } from '../data/blogData';
import { Search, Calendar, User, Clock, ArrowRight, ChevronRight } from 'lucide-react';

const BlogPage = () => {
    const navigate = useNavigate();
    const { theme } = useTheme();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'AI', 'Automation', 'Future'];

    const filteredPosts = blogPosts.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="app-wrapper" style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--bg-main)', color: 'white', fontFamily: 'Inter, sans-serif' }}>
            <SEO title="Blog" />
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

            <main style={{ flex: 1, position: 'relative', zIndex: 10 }}>
                {/* Hero section */}
                <section style={heroSectionStyle}>
                    <div style={containerStyle}>
                        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
                            <div style={badgeStyle}>OUR BLOG</div>
                            <h1 style={heroTitleStyle}>Insights from the <span style={gradientTextStyle}>Frontiers of AI</span></h1>
                            <p style={heroSubtitleStyle}>
                                Explore the latest trends, research, and breakthroughs in Artificial Intelligence, automation, and the future of technology.
                            </p>

                            <div style={searchContainerStyle}>
                                <div style={searchWrapperStyle}>
                                    <Search size={20} color="#94a3b8" />
                                    <input
                                        type="text"
                                        placeholder="Search articles..."
                                        style={searchInputStyle}
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Filters */}
                <section style={{ padding: '20px 0 60px' }}>
                    <div style={containerStyle}>
                        <div style={filterGroupStyle}>
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    style={{
                                        ...categoryBtnStyle,
                                        backgroundColor: selectedCategory === cat ? '#00c972' : 'rgba(255, 255, 255, 0.05)',
                                        color: selectedCategory === cat ? 'white' : '#94a3b8',
                                        border: selectedCategory === cat ? '1px solid #00c972' : '1px solid rgba(255, 255, 255, 0.1)'
                                    }}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Blog Grid */}
                <section style={{ paddingBottom: '120px' }}>
                    <div style={containerStyle}>
                        {filteredPosts.length > 0 ? (
                            <div style={blogGridStyle}>
                                {filteredPosts.map(post => (
                                    <div
                                        key={post.id}
                                        style={blogCardStyle}
                                        onClick={() => navigate(`/blog/${post.id}`)}
                                        className="blog-card"
                                    >
                                        <div style={imageWrapperStyle}>
                                            <img src={post.image} alt={post.title} style={blogImageStyle} />
                                            <div style={categoryBadgeStyle}>{post.category}</div>
                                        </div>
                                        <div style={cardContentStyle}>
                                            <div style={metaGroupStyle}>
                                                <div style={metaItemStyle}><Calendar size={14} /> {post.date}</div>
                                                <div style={metaItemStyle}><Clock size={14} /> {post.readTime}</div>
                                            </div>
                                            <h3 style={cardTitleStyle}>{post.title}</h3>
                                            <p style={cardExcerptStyle}>{post.excerpt}</p>
                                            <div style={readMoreStyle}>
                                                Read More <ArrowRight size={18} />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '100px 0' }}>
                                <h3 style={{ fontSize: '24px', color: '#94a3b8' }}>No articles found matching your search.</h3>
                                <button
                                    style={{ ...categoryBtnStyle, marginTop: '20px', background: '#00c972', color: 'white' }}
                                    onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                                >
                                    Clear Filters
                                </button>
                            </div>
                        )}
                    </div>
                </section>
            </main>

            <Footer />

            <style>
                {`
                    .blog-card {
                        transition: all 0.3s ease;
                        cursor: pointer;
                        background: rgba(30, 41, 59, 0.5) !important;
                        backdrop-filter: blur(10px);
                    }
                    .blog-card:hover {
                        transform: translateY(-10px);
                        border-color: rgba(0, 201, 114, 0.4) !important;
                        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
                        background: rgba(30, 41, 59, 0.7) !important;
                    }
                    .blog-card:hover h3 {
                        color: #00c972;
                    }
                    .blog-card:hover img {
                        transform: scale(1.05);
                    }
                `}
            </style>
        </div>
    );
};

// Styles
const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px'
};

const heroSectionStyle = {
    padding: '120px 0 60px',
    position: 'relative'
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
    letterSpacing: '-0.02em'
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
    marginBottom: '40px'
};

const searchContainerStyle = {
    maxWidth: '500px',
    margin: '0 auto'
};

const searchWrapperStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    background: 'rgba(30, 41, 59, 0.5)',
    padding: '14px 20px',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)'
};

const searchInputStyle = {
    background: 'none',
    border: 'none',
    color: 'white',
    fontSize: '16px',
    width: '100%',
    outline: 'none'
};

const filterGroupStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    flexWrap: 'wrap'
};

const categoryBtnStyle = {
    padding: '10px 24px',
    borderRadius: '100px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
};

const blogGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '30px'
};

const blogCardStyle = {
    background: '#1e293b',
    borderRadius: '24px',
    overflow: 'hidden',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    display: 'flex',
    flexDirection: 'column'
};

const imageWrapperStyle = {
    height: '220px',
    overflow: 'hidden',
    position: 'relative'
};

const blogImageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.5s ease'
};

const categoryBadgeStyle = {
    position: 'absolute',
    top: '20px',
    left: '20px',
    background: '#00c972',
    color: 'white',
    padding: '6px 14px',
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: '700'
};

const cardContentStyle = {
    padding: '30px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1
};

const metaGroupStyle = {
    display: 'flex',
    gap: '16px',
    marginBottom: '16px'
};

const metaItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    color: '#64748b'
};

const cardTitleStyle = {
    fontSize: '22px',
    fontWeight: '800',
    marginBottom: '12px',
    lineHeight: '1.3',
    transition: 'color 0.2s'
};

const cardExcerptStyle = {
    fontSize: '15px',
    color: '#94a3b8',
    lineHeight: '1.6',
    marginBottom: '24px',
    display: '-webkit-box',
    WebkitLineClamp: '3',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
};

const readMoreStyle = {
    marginTop: 'auto',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: '#00c972',
    fontSize: '15px',
    fontWeight: '700'
};

const wavesContainerStyle = {
    position: 'fixed',
    bottom: 0,
    left: 0,
    width: '100%',
    zIndex: 0,
    opacity: 0.8
};

export default BlogPage;
