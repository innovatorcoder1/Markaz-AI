import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Youtube, Instagram, Facebook, Mail, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={footerStyle}>
            <div style={containerStyle}>
                <div style={gridStyle}>
                    {/* Brand Section */}
                    <div style={columnStyle}>
                        <h3 style={brandStyle}>Markaz AI</h3>
                        <p style={descriptionStyle}>
                            Empowering the future with advanced AI solutions.
                            Your all-in-one platform for intelligence, creativity, and productivity.
                        </p>
                        <div style={socialLinksStyle}>
                            <a href="https://www.facebook.com/share/16mLvPFQaJ/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" style={socialIconStyle}>
                                <Facebook size={20} />
                            </a>
                            <a href="https://www.instagram.com/arteanalytics?igsh=MTI0MWptZTZwZmM1" target="_blank" rel="noopener noreferrer" style={socialIconStyle}>
                                <Instagram size={20} />
                            </a>
                            <a href="https://www.linkedin.com/company/arte-analytics-solutions/posts/?feedView=all" target="_blank" rel="noopener noreferrer" style={socialIconStyle}>
                                <Linkedin size={20} />
                            </a>
                            <a href="https://www.youtube.com/@ArteAnalytics" target="_blank" rel="noopener noreferrer" style={socialIconStyle}>
                                <Youtube size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div style={columnStyle}>
                        <h4 style={headingStyle}>Product</h4>
                        <ul style={listStyle}>
                            <li><Link to="/features" style={linkStyle}>Features</Link></li>
                            <li><Link to="/pricing" style={linkStyle}>Pricing</Link></li>
                            <li><Link to="/chat" style={linkStyle}>AI Models</Link></li>
                            <li><Link to="/affiliate" style={linkStyle}>Affiliate Program</Link></li>
                            <li><Link to="/home" style={linkStyle}>Showcase</Link></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div style={columnStyle}>
                        <h4 style={headingStyle}>Resources</h4>
                        <ul style={listStyle}>
                            <li><Link to="/terms" style={linkStyle}>Terms of Service</Link></li>
                            <li><Link to="/docs" style={linkStyle}>Documentation</Link></li>
                            <li><Link to="/api-reference" style={linkStyle}>API Reference</Link></li>
                            <li><Link to="/blog" style={linkStyle}>Blog</Link></li>
                            <li><Link to="/community" style={linkStyle}>Community</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div style={columnStyle}>
                        <h4 style={headingStyle}>Contact</h4>
                        <ul style={listStyle}>
                            <li style={contactItemStyle}><Mail size={16} /> info@arteanalytics.com</li>
                            <li style={contactItemStyle}><Phone size={16} /> +92 336 0000283</li>
                            <li style={contactItemStyle}>Malikabad shopping mall, Rawalpindi, Pakistan.</li>
                        </ul>
                    </div>
                </div>

                <div style={bottomBarStyle}>
                    <p style={copyrightStyle}>
                        © {new Date().getFullYear()} Markaz AI. All rights reserved. | <Link to="/terms" style={{ color: '#94a3b8', textDecoration: 'none', marginLeft: '8px' }}>Terms of Service</Link> | <span style={{ color: '#00c972' }}>Designed & Developed by Arte Analytics</span>
                    </p>
                    <p style={madeWithStyle}>
                        Powered by Arte Analytics
                    </p>
                </div>
            </div>
            <style>
                {`
                footer a:hover {
                    color: #00c972 !important;
                    transform: translateX(2px);
                }
                `}
            </style>
        </footer>
    );
};

const footerStyle = {
    backgroundColor: 'var(--bg-main)',
    backdropFilter: 'blur(10px)',
    borderTop: '1px solid var(--border-color)',
    padding: '60px 0 20px',
    marginTop: '60px',
    color: 'var(--text-secondary)'
};

const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px'
};

const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '40px',
    marginBottom: '40px'
};

const columnStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
};

const brandStyle = {
    fontSize: '28px',
    fontWeight: '900',
    color: 'white',
    margin: 0,
    background: 'linear-gradient(135deg, #00c972 0%, #00ea87 50%, #15a7e0 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '-1px'
};

const descriptionStyle = {
    fontSize: '14px',
    lineHeight: '1.6',
    maxWidth: '300px'
};

const headingStyle = {
    fontSize: '16px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    margin: 0
};

const listStyle = {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
};

const linkStyle = {
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'all 0.2s ease',
    display: 'inline-block'
};

const socialLinksStyle = {
    display: 'flex',
    gap: '16px',
    marginTop: '10px'
};

const socialIconStyle = {
    color: '#94a3b8',
    transition: 'color 0.2s ease',
    cursor: 'pointer'
};

const contactItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px'
};

const bottomBarStyle = {
    borderTop: '1px solid var(--border-color)',
    paddingTop: '30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px'
};

const copyrightStyle = {
    fontSize: '13px',
    margin: 0
};

const madeWithStyle = {
    fontSize: '13px',
    margin: 0,
    display: 'flex',
    alignItems: 'center'
};

export default Footer;
