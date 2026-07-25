import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ParticlesBackground from '../components/ParticlesBackground';
import { useTheme } from '../context/ThemeContext';
import SEO from '../components/SEO';
import {
    Code,
    Terminal,
    Copy,
    Check,
    ChevronRight,
    Info,
    Key,
    MessageSquare,
    Image as ImageIcon,
    FileText,
    Cpu
} from 'lucide-react';

const ApiReferencePage = () => {
    const { theme } = useTheme();
    const [activeTab, setActiveTab] = useState('curl');
    const [copiedSection, setCopiedSection] = useState('');

    const copyToClipboard = (text, section) => {
        navigator.clipboard.writeText(text);
        setCopiedSection(section);
        setTimeout(() => setCopiedSection(''), 2000);
    };

    const codeExamples = {
        chat: {
            curl: `curl https://api.markazai.cloud/v1/chat \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-5.2",
    "messages": [
      {"role": "user", "content": "Explain agentic AI in simple terms"}
    ]
  }'`,
            python: `import requests

url = "https://api.markazai.cloud/v1/chat"
headers = {
    "Authorization": "Bearer YOUR_API_KEY",
    "Content-Type": "application/json"
}
data = {
    "model": "gpt-5.2",
    "messages": [{"role": "user", "content": "Explain agentic AI"}]
}

response = requests.post(url, headers=headers, json=data)
print(response.json())`,
            js: `const response = await fetch('https://api.markazai.cloud/v1/chat', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    model: 'gpt-5.2',
    messages: [{ role: 'user', content: 'Explain agentic AI' }]
  })
});

const data = await response.json();
console.log(data);`
        }
    };

    return (
        <div className="app-wrapper" style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--bg-main)', color: 'white', fontFamily: 'Inter, sans-serif' }}>
            <SEO title="API Reference" />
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
                        <div style={badgeStyle}>API REFERENCE</div>
                        <h1 style={heroTitleStyle}>Build the Future with <span style={gradientTextStyle}>Markaz API</span></h1>
                        <p style={heroSubtitleStyle}>
                            Integrate our state-of-the-art AI models directly into your applications with our robust, low-latency developer platform.
                        </p>
                    </div>

                    <div style={docGridStyle}>
                        {/* Sidebar */}
                        <aside style={sidebarStyle} className="hide-scrollbar">
                            <h4 style={sidebarHeadingStyle}>Getting Started</h4>
                            <ul style={sidebarListStyle}>
                                <li style={sidebarItemStyle}><Key size={16} /> Authentication</li>
                                <li style={sidebarItemStyle}><Info size={16} /> Base URL</li>
                                <li style={sidebarItemStyle}><FileText size={16} /> Errors</li>
                            </ul>

                            <h4 style={sidebarHeadingStyle}>Core API</h4>
                            <ul style={sidebarListStyle}>
                                <li style={sidebarItemStyle}><MessageSquare size={16} /> Chat Completions</li>
                                <li style={sidebarItemStyle}><ImageIcon size={16} /> Image Generation</li>
                                <li style={sidebarItemStyle}><Cpu size={16} /> Model List</li>
                            </ul>
                        </aside>

                        {/* Content */}
                        <div style={contentAreaStyle}>
                            {/* Authentication Section */}
                            <section style={sectionStyle}>
                                <h2 style={sectionTitleStyle}>Authentication</h2>
                                <p style={textStyle}>
                                    The Markaz API uses API keys for authentication. You can find your API key in the Developer Settings section of your dashboard.
                                </p>
                                <div style={alertStyle}>
                                    <Info size={20} style={{ flexShrink: 0 }} />
                                    <p style={{ margin: 0, fontSize: '14px' }}>
                                        Keep your API key secure. Do not share it in publicly accessible areas (like client-side code).
                                    </p>
                                </div>
                                <code style={inlineCodeStyle}>Authorization: Bearer YOUR_API_KEY</code>
                            </section>

                            {/* Chat Endpoints Section */}
                            <section style={sectionStyle}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                                    <span style={methodBadgeStyle}>POST</span>
                                    <h2 style={{ ...sectionTitleStyle, marginBottom: 0 }}>Create Chat Completion</h2>
                                </div>
                                <p style={textStyle}>
                                    Generate responses from our flagship models including GPT-5.2 and Sora-2. Pass an array of messages to maintain conversation context.
                                </p>

                                {/* Code Tabs */}
                                <div style={codeBoxStyle}>
                                    <div style={codeHeaderStyle}>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            {['curl', 'python', 'js'].map(lang => (
                                                <button
                                                    key={lang}
                                                    onClick={() => setActiveTab(lang)}
                                                    style={{
                                                        ...tabButtonStyle,
                                                        borderColor: activeTab === lang ? '#00c972' : 'transparent',
                                                        color: activeTab === lang ? '#00c972' : '#94a3b8'
                                                    }}
                                                >
                                                    {lang === 'js' ? 'JavaScript' : lang.toUpperCase()}
                                                </button>
                                            ))}
                                        </div>
                                        <button
                                            onClick={() => copyToClipboard(codeExamples.chat[activeTab], 'chat')}
                                            style={copyButtonStyle}
                                        >
                                            {copiedSection === 'chat' ? <Check size={16} /> : <Copy size={16} />}
                                        </button>
                                    </div>
                                    <div style={codeContentStyle}>
                                        <pre style={preStyle}>
                                            <code>{codeExamples.chat[activeTab]}</code>
                                        </pre>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />

            <style>
                {`
                .hide-scrollbar::-webkit-scrollbar { display: none; }
                .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
                
                @media (max-width: 992px) {
                    .doc-grid-layout { 
                        grid-template-columns: 1fr !important; 
                    }
                    aside { display: none !important; }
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

const badgeStyle = {
    display: 'inline-block',
    padding: '6px 16px',
    background: 'rgba(56, 189, 248, 0.1)',
    border: '1px solid rgba(56, 189, 248, 0.3)',
    borderRadius: '100px',
    color: '#38bdf8',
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
    background: 'linear-gradient(135deg, #38bdf8 0%, #00c972 100%)',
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

const docGridStyle = {
    display: 'grid',
    gridTemplateColumns: '250px 1fr',
    gap: '60px',
    alignItems: 'start',
    marginTop: '60px'
};

const sidebarStyle = {
    position: 'sticky',
    top: '100px',
    background: 'rgba(255, 255, 255, 0.02)',
    padding: '24px',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
};

const sidebarHeadingStyle = {
    fontSize: '12px',
    fontWeight: '700',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '16px',
    marginTop: '24px'
};

const sidebarListStyle = {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
};

const sidebarItemStyle = {
    fontSize: '14px',
    color: '#94a3b8',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    cursor: 'pointer',
    transition: 'color 0.2s',
    '&:hover': {
        color: 'white'
    }
};

const contentAreaStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '80px'
};

const sectionStyle = {
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    paddingBottom: '40px'
};

const sectionTitleStyle = {
    fontSize: '28px',
    fontWeight: '800',
    marginBottom: '16px',
    color: 'white'
};

const textStyle = {
    fontSize: '16px',
    color: '#94a3b8',
    lineHeight: '1.7',
    marginBottom: '24px'
};

const alertStyle = {
    background: 'rgba(56, 189, 248, 0.1)',
    border: '1px solid rgba(56, 189, 248, 0.2)',
    padding: '16px',
    borderRadius: '12px',
    color: '#38bdf8',
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
    marginBottom: '24px'
};

const inlineCodeStyle = {
    background: 'rgba(0, 0, 0, 0.3)',
    color: '#00c972',
    padding: '4px 8px',
    borderRadius: '6px',
    fontSize: '14px',
    fontFamily: 'monospace'
};

const methodBadgeStyle = {
    fontSize: '12px',
    fontWeight: '800',
    color: '#00c972',
    background: 'rgba(0, 201, 114, 0.1)',
    padding: '4px 10px',
    borderRadius: '6px',
    border: '1px solid rgba(0, 201, 114, 0.3)'
};

const codeBoxStyle = {
    background: '#0f172a',
    borderRadius: '16px',
    overflow: 'hidden',
    border: '1px solid rgba(255, 255, 255, 0.1)'
};

const codeHeaderStyle = {
    background: 'rgba(255, 255, 255, 0.02)',
    padding: '8px 16px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
};

const tabButtonStyle = {
    background: 'transparent',
    border: 'none',
    borderBottom: '2px solid transparent',
    padding: '8px 12px',
    fontSize: '12px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.2s'
};

const copyButtonStyle = {
    background: 'transparent',
    border: 'none',
    color: '#64748b',
    cursor: 'pointer',
    padding: '8px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '&:hover': {
        color: 'white',
        background: 'rgba(255, 255, 255, 0.05)'
    }
};

const codeContentStyle = {
    padding: '24px'
};

const preStyle = {
    margin: 0,
    fontSize: '14px',
    fontFamily: 'JetBrains Mono, Fira Code, monospace',
    lineHeight: '1.5',
    color: '#cbd5e1'
};

const wavesContainerStyle = {
    position: 'fixed',
    bottom: 0,
    left: 0,
    width: '100%',
    zIndex: 0,
    opacity: 0.8
};

export default ApiReferencePage;
