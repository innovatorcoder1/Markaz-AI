import React, { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Apple } from 'lucide-react';
import logo from '../assets/arte analytics logo.png';
import { supabase } from '../lib/supabase';

import ParticlesBackground from '../components/ParticlesBackground';
import SEO from '../components/SEO';

const SignupPage = () => {
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const referralCode = searchParams.get('ref');

    // Store referral code if present
    if (referralCode) {
        // Store in a cookie with 30 day expiry (simple document.cookie implementation)
        const expires = new Date();
        expires.setTime(expires.getTime() + (30 * 24 * 60 * 60 * 1000));
        document.cookie = `markaz_ref=${referralCode};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
        console.log('Referral code captured and stored:', referralCode);
    }

    const handleGoogleSignIn = async () => {
        setError('');
        setIsSubmitting(true);
        try {
            const redirectTo = window.location.origin;
            console.log('Initiating Google Sign-up with redirect to:', redirectTo);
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

    const handleAppleSignIn = async () => {
        setError('');
        setIsSubmitting(true);
        try {
            console.log('Initiating Apple Sign-up with redirect to:', window.location.origin);
            const { error: authError } = await supabase.auth.signInWithOAuth({
                provider: 'apple',
                options: {
                    redirectTo: window.location.origin
                }
            });
            if (authError) throw authError;
        } catch (err) {
            console.error('Apple Sign-in error:', err);
            setError(err.message || 'Apple sign-in failed.');
            setIsSubmitting(false);
        }
    };

    return (
        <div style={pageStyle}>
            <SEO title="Sign Up" />
            <ParticlesBackground background="rgba(15, 23, 42, 0.9)" />
            {/* Background Decorations */}
            <div style={blob1Style}></div>
            <div style={blob2Style}></div>

            <div style={cardStyle} className="fade-in auth-card">
                <div style={headerStyle}>
                    <img src={logo} alt="Markaz AI" style={logoStyle} />
                    <h1 style={titleStyle} className="markaz-title">Markaz AI</h1>
                    <p style={subtitleStyle}>Join the elite community of AI enthusiasts</p>
                    {error && <p style={{ color: '#ff4d4d', fontSize: '14px', marginTop: '10px' }}>{error}</p>}
                </div>

                <div style={socialGroupStyle}>
                    <button style={googleButtonStyle} onClick={handleGoogleSignIn} disabled={isSubmitting}>
                        <img src="https://www.google.com/favicon.ico" style={{ width: 24 }} />
                        <span style={buttonTextStyle}>Sign up with Google</span>
                    </button>

                    <button style={appleButtonStyle} onClick={handleAppleSignIn} disabled={isSubmitting}>
                        <Apple size={24} color="white" fill="white" />
                        <span style={buttonTextStyle}>Sign up with Apple</span>
                    </button>
                </div>

                <p style={{ ...footerStyle, marginTop: '20px', fontSize: '12px', color: '#64748b' }}>
                    By signing up, you agree to our <Link to="/terms" style={{ color: '#00c972', textDecoration: 'none' }}>Terms of Service</Link>
                </p>

                <p style={footerStyle}>
                    Already have an account? <Link to="/login" style={linkStyle}>Log in here</Link>
                </p>
            </div>

            <style>
                {`
                .fade-in { animation: fadeIn 0.6s ease-out; }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
                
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

// Reusing shared styles from LoginPage for consistency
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
    padding: '40px',
    width: '100%',
    maxWidth: '450px',
    maxHeight: '95vh',
    overflowY: 'auto',
    zIndex: 1,
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
};

const headerStyle = { textAlign: 'center', marginBottom: '32px' };
const logoStyle = { width: '60px', height: '60px', marginBottom: '12px' };
const titleStyle = { fontSize: '28px', fontWeight: '900', margin: '0 0 4px 0', letterSpacing: '-1px' };
const subtitleStyle = { color: '#94a3b8', fontSize: '13px' };

const socialGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginBottom: '24px'
};

const googleButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    backgroundColor: '#ffffff',
    border: 'none',
    borderRadius: '12px',
    padding: '16px',
    width: '100%',
    color: '#1f2937',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
};

const appleButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    backgroundColor: '#000000',
    border: '1px solid #334155',
    borderRadius: '12px',
    padding: '16px',
    width: '100%',
    color: 'white',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)'
};

const buttonTextStyle = {
    fontSize: '16px',
    fontWeight: '600',
    letterSpacing: '0.3px'
};

const footerStyle = { textAlign: 'center', marginTop: '24px', color: '#94a3b8', fontSize: '13px' };
const linkStyle = { color: '#00c972', fontWeight: '700', textDecoration: 'none' };

export default SignupPage;

