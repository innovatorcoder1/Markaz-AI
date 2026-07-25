import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, ArrowLeft, Send } from 'lucide-react';
import logo from '../assets/arte analytics logo.png';
import { supabase } from '../lib/supabase';
import ParticlesBackground from '../components/ParticlesBackground';
import SEO from '../components/SEO';

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        if (!email) return;

        setIsSubmitting(true);
        try {
            const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: window.location.origin + '/reset-password',
            });

            if (resetError) throw resetError;

            setMessage('Password reset email sent! Check your inbox for further instructions.');
        } catch (err) {
            console.error('Password reset error:', err);
            setError(err.message || 'Failed to send password reset email. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={pageStyle}>
            <SEO title="Forgot Password" />
            <ParticlesBackground />

            <div style={containerStyle}>
                <div style={logoContainerStyle}>
                    <img src={logo} alt="Arte Analytics" style={logoStyle} onClick={() => navigate('/')} />
                </div>

                <div style={cardStyle}>
                    <div style={{ marginBottom: '24px' }}>
                        <Link to="/login" style={backLinkStyle}>
                            <ArrowLeft size={16} /> Back to Login
                        </Link>
                    </div>

                    <h1 style={titleStyle}>Reset Password</h1>
                    <p style={subtitleStyle}>
                        Enter your email address and we'll send you a link to reset your password.
                    </p>

                    <form onSubmit={handleSubmit} style={formStyle}>
                        {error && <div style={errorStyle}>{error}</div>}
                        {message && <div style={successStyle}>{message}</div>}

                        <div style={inputGroupStyle}>
                            <label style={labelStyle}>Email Address</label>
                            <div style={inputWrapperStyle}>
                                <Mail size={20} style={iconStyle} />
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    style={inputStyle}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            style={{
                                ...buttonStyle,
                                opacity: isSubmitting ? 0.7 : 1,
                                cursor: isSubmitting ? 'not-allowed' : 'pointer'
                            }}
                        >
                            {isSubmitting ? 'Sending...' : (
                                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    Send Reset Link <Send size={18} />
                                </span>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

// Styles (consistent with LoginPage)
const pageStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    backgroundColor: 'var(--bg-main)',
    position: 'relative'
};

const containerStyle = {
    width: '100%',
    maxWidth: '450px',
    zIndex: 10
};

const logoContainerStyle = {
    textAlign: 'center',
    marginBottom: '32px'
};

const logoStyle = {
    height: '60px',
    cursor: 'pointer'
};

const cardStyle = {
    backgroundColor: 'rgba(30, 41, 59, 0.7)',
    backdropFilter: 'blur(16px)',
    padding: '40px',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
};

const titleStyle = {
    fontSize: '28px',
    fontWeight: '800',
    color: 'white',
    marginBottom: '8px'
};

const subtitleStyle = {
    color: '#94a3b8',
    fontSize: '15px',
    lineHeight: '1.5',
    marginBottom: '32px'
};

const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
};

const inputGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
};

const labelStyle = {
    fontSize: '14px',
    fontWeight: '600',
    color: '#e2e8f0'
};

const inputWrapperStyle = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center'
};

const iconStyle = {
    position: 'absolute',
    left: '16px',
    color: '#64748b'
};

const inputStyle = {
    width: '100%',
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    padding: '12px 16px 12px 48px',
    color: 'white',
    fontSize: '15px',
    outline: 'none',
    transition: 'all 0.2s'
};

const buttonStyle = {
    backgroundColor: '#00c972',
    color: 'white',
    padding: '14px',
    borderRadius: '12px',
    border: 'none',
    fontSize: '16px',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '10px',
    transition: 'transform 0.2s, box-shadow 0.2s',
    boxShadow: '0 4px 14px 0 rgba(0, 201, 114, 0.39)'
};

const backLinkStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    color: '#94a3b8',
    fontSize: '14px',
    textDecoration: 'none',
    transition: 'color 0.2s'
};

const errorStyle = {
    padding: '12px',
    borderRadius: '12px',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.2)',
    color: '#f87171',
    fontSize: '14px',
    textAlign: 'center'
};

const successStyle = {
    padding: '12px',
    borderRadius: '12px',
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    border: '1px solid rgba(34, 197, 94, 0.2)',
    color: '#4ade80',
    fontSize: '14px',
    textAlign: 'center'
};

export default ForgotPasswordPage;
