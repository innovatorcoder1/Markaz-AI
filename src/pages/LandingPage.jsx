import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ParticlesBackground from '../components/ParticlesBackground';
import SEO from '../components/SEO';

import './LandingPage.css';

const LandingPage = () => {
    const navigate = useNavigate();
    const { user, loading } = useAuth();

    useEffect(() => {
        if (!loading && user) {
            navigate('/home');
        }
    }, [user, loading, navigate]);

    return (
        <div style={containerStyle}>
            <SEO title="Best AI Platform" />
            <ParticlesBackground id="tsparticles" background="linear-gradient(135deg, #0f172a 0%, #1e293b 100%)" />

            <div style={contentStyle}>
                <h1 className="welcome-text">
                    Welcome To Markaz AI
                </h1>

                <div className="animated-line"></div>

                <button
                    className="enter-button"
                    onClick={() => navigate('/home')}
                >
                    Enter
                </button>

                <div className="tagline-container">
                    <p className="primary-tagline">
                        Pakistan’s <span className="highlight">#1 AI Application</span>, bringing every AI tool under one roof.
                    </p>
                    <p className="secondary-tagline">
                        Turn complex challenges into simple solutions with Markaz AI.
                    </p>
                    <p className="dev-credit">
                        Designed & Developed by Arte Analytics
                    </p>
                </div>
            </div>

        </div>
    );
};

const containerStyle = {
    position: 'relative',
    width: '100vw',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f172a',
    overflow: 'hidden'
};

const contentStyle = {
    position: 'relative',
    zIndex: 10,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
};

export default LandingPage;
