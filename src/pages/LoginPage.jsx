import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, ArrowRight, Github } from 'lucide-react';
import logo from '../assets/arte analytics logo.png';
import { supabase } from '../lib/supabase';

import ParticlesBackground from '../components/ParticlesBackground';
import SEO from '../components/SEO';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const handleGoogleSignIn = async () => {
        setError('');
        setIsSubmitting(true);
        try {
            const redirectTo = window.location.origin;
            console.log('Initiating Google Sign-in with redirect to:', redirectTo);

            const { error: authError } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: redirectTo
                }
            });
            if (authError) throw authError;
        } catch (err) {
            console.error('Google Sign-in error:', err);
            // Specific error message requested by user in previous contexts
            const msg = (err.message && err.message.includes('unauthorized-domain'))
                ? 'Payment is due. Please complete the payment to continue using the service.'
                : (err.message || 'Google sign-in failed.');
            setError(msg);
            setIsSubmitting(false);
        }
    };

    useEffect(() => {
        // Check if redirected from signup with a success message
        if (location.state?.message) {
            setSuccessMessage(location.state.message);
            if (location.state?.email) {
                setEmail(location.state.email);
            }
        }
    }, [location]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!email || !password) return;

        setIsSubmitting(true);
        try {
            const { data, error: authError } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (authError) throw authError;

            console.log('Login successful - User:', data.user);

            // Redirect to the page they were trying to access, or default to home
            const from = location.state?.from?.pathname || '/home';
            navigate(from, { replace: true });
        } catch (err) {
            console.error('Login error:', err);
            let msg = 'Something went wrong. Please try again.';
            if (err.message === 'Invalid login credentials') {
                msg = 'Invalid email or password.';
            } else if (err.message.includes('Email not confirmed')) {
                msg = 'Please verify your email address before logging in. Check your inbox for the link.';
            }
            setError(msg);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={pageStyle}>
            <SEO title="Login" />
            <ParticlesBackground background="rgba(15, 23, 42, 0.9)" />
            {/* Background Decorations */}
            <div style={blob1Style}></div>
            <div style={blob2Style}></div>

            <div style={cardStyle} className="fade-in auth-card">
                <div style={headerStyle}>
                    <img src={logo} alt="Markaz AI" style={logoStyle} />
                    <h1 style={titleStyle} className="markaz-title">Markaz AI</h1>
                    <p style={subtitleStyle}>Excellent choice to continue your AI journey</p>
                    {successMessage && <p style={{ color: '#00c972', fontSize: '14px', marginTop: '10px' }}>{successMessage}</p>}
                    {error && <p style={{ color: '#ff4d4d', fontSize: '14px', marginTop: '10px' }}>{error}</p>}
                </div>

                <form onSubmit={handleSubmit} style={formStyle}>
                    <div style={inputGroupStyle}>
                        <label style={labelStyle}>Email Address</label>
                        <div style={inputWrapperStyle}>
                            <Mail size={18} style={iconStyle} />
                            <input
                                type="email"
                                placeholder="name@company.com"
                                style={inputStyle}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                autoComplete="username"
                            />
                        </div>
                    </div>

                    <div style={inputGroupStyle}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <label style={labelStyle}>Password</label>
                            <Link to="/forgot-password" style={forgotStyle}>Forgot password?</Link>
                        </div>
                        <div style={inputWrapperStyle}>
                            <Lock size={18} style={iconStyle} />
                            <input
                                type="password"
                                placeholder="••••••••"
                                style={inputStyle}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                autoComplete="current-password"
                            />
                        </div>
                    </div>

                    <button type="submit" style={{ ...buttonStyle, opacity: isSubmitting ? 0.7 : 1 }} className="hover-lift" disabled={isSubmitting}>
                        {isSubmitting ? 'Signing In...' : 'Sign In'} <ArrowRight size={18} />
                    </button>
                </form>

                <div style={dividerStyle}>
                    <span style={dividerTextStyle}>or continue with</span>
                </div>

                <div style={socialGroupStyle}>
                    <button style={socialButtonStyle}><Github size={20} /> GitHub</button>
                    <button style={socialButtonStyle} onClick={handleGoogleSignIn} disabled={isSubmitting}>
                        <img src="https://www.google.com/favicon.ico" style={{ width: 18 }} /> Google
                    </button>
                </div>

                <p style={footerStyle}>
                    Don't have an account? <Link to="/signup" style={linkStyle}>Sign up for free</Link>
                </p>
            </div>

            <style>
                {`
                .fade-in { animation: fadeIn 0.6s ease-out; }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
                
                .hover-lift { transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
                .hover-lift:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(0, 201, 114, 0.3) !important; filter: brightness(1.05); }
                
                input:focus { border-color: var(--primary-accent) !important; box-shadow: 0 0 0 4px rgba(0, 201, 114, 0.1) !important; outline: none; }
                
                .auth-card::-webkit-scrollbar { width: 6px; }
                .auth-card::-webkit-scrollbar-track { background: transparent; }
                .auth-card::-webkit-scrollbar-thumb { background: rgba(0, 201, 114, 0.2); border-radius: 10px; }
                .auth-card::-webkit-scrollbar-thumb:hover { background: rgba(0, 201, 114, 0.4); }

                .markaz-title {
                    background: linear-gradient(135deg, #00c972 0%, #00ea87 50%, #15a7e0 100%);
                    -webkit-background-clip: text;
                    background-clip: text;
                    color: transparent;
                }
                `}
            </style>
        </div>
    );
};

const pageStyle = {
    height: '100vh',
    width: '100vw',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: "'Inter', sans-serif"
};

const blob1Style = {
    position: 'absolute',
    top: '-10%',
    left: '-5%',
    width: '40%',
    height: '50%',
    background: 'radial-gradient(circle, rgba(0, 201, 114, 0.15) 0%, transparent 70%)',
    filter: 'blur(80px)',
    zIndex: 0
};

const blob2Style = {
    position: 'absolute',
    bottom: '-10%',
    right: '-5%',
    width: '40%',
    height: '50%',
    background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
    filter: 'blur(80px)',
    zIndex: 0
};

const cardStyle = {
    backgroundColor: '#0f172a',
    border: '1px solid #1e293b',
    borderRadius: '24px',
    padding: '28px 40px',
    width: '100%',
    maxWidth: '450px',
    maxHeight: '95vh',
    overflowY: 'auto',
    zIndex: 1,
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
};

const headerStyle = { textAlign: 'center', marginBottom: '20px' };
const logoStyle = { width: '60px', height: '60px', marginBottom: '12px' };
const titleStyle = { fontSize: '28px', fontWeight: '900', margin: '0 0 4px 0', letterSpacing: '-1px' };
const subtitleStyle = { color: '#94a3b8', fontSize: '14px' };

const formStyle = { display: 'flex', flexDirection: 'column', gap: '14px' };
const inputGroupStyle = { display: 'flex', flexDirection: 'column', gap: '6px' };
const labelStyle = { color: '#e2e8f0', fontSize: '14px', fontWeight: '600', marginLeft: '4px' };
const inputWrapperStyle = { position: 'relative', display: 'flex', alignItems: 'center' };
const iconStyle = { position: 'absolute', left: '16px', color: '#64748b' };

const inputStyle = {
    width: '100%',
    backgroundColor: '#1e293b',
    border: '1px solid #334155',
    borderRadius: '12px',
    padding: '12px 16px 12px 48px',
    color: 'white',
    fontSize: '15px',
    transition: 'all 0.2s'
};

const forgotStyle = { color: '#00c972', fontSize: '12px', fontWeight: '600', textDecoration: 'none' };

const buttonStyle = {
    marginTop: '12px',
    backgroundColor: '#00c972',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    padding: '14px',
    fontSize: '16px',
    fontWeight: '700',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    boxShadow: '0 4px 12px rgba(0, 201, 114, 0.2)'
};

const dividerStyle = { position: 'relative', margin: '20px 0', textAlign: 'center' };
const dividerTextStyle = {
    backgroundColor: 'transparent',
    padding: '0 16px',
    color: '#64748b',
    fontSize: '13px',
    position: 'relative',
    zIndex: 1,
    '::before': { content: '""', position: 'absolute', top: '50%', left: '-100%', width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)' }
};

const socialGroupStyle = { display: 'flex', gap: '12px' };
const socialButtonStyle = {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    backgroundColor: '#1e293b',
    border: '1px solid #334155',
    borderRadius: '12px',
    padding: '10px',
    color: 'white',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s'
};

const footerStyle = { textAlign: 'center', marginTop: '32px', color: '#94a3b8', fontSize: '14px' };
const linkStyle = { color: '#00c972', fontWeight: '700', textDecoration: 'none' };

export default LoginPage;
