import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { X, Sun, Zap, Image, Video, ArrowRight, Waves } from 'lucide-react';
import './SummerSaleModal.css';

const SummerSaleModal = () => {
    const [isVisible, setIsVisible] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // Check if shown in this session
        const isShown = sessionStorage.getItem('summerModalShown');
        if (!isShown) {
            const timer = setTimeout(() => {
                setIsVisible(true);
            }, 1500); // Show after 1.5 seconds
            return () => clearTimeout(timer);
        }
    }, []);

    const handleClose = () => {
        setIsVisible(false);
        sessionStorage.setItem('summerModalShown', 'true');
    };

    const handleClaim = () => {
        setIsVisible(false);
        sessionStorage.setItem('summerModalShown', 'true');
        navigate('/pricing');
    };

    if (!isVisible || typeof document === 'undefined' || !document.body) return null;

    return createPortal(
        <div className="summer-modal-overlay">
            <div className="summer-modal-container">
                <div className="summer-decor-glow" />
                <button className="summer-close-btn" onClick={handleClose}>
                    <X size={24} />
                </button>

                <div className="summer-badge">
                    <Sun size={16} className="sun-rotate" style={{ marginRight: '8px' }} />
                    Summer Blast Sale
                    <Sun size={16} className="sun-rotate" style={{ marginLeft: '8px' }} />
                </div>

                <h2 className="summer-title">
                    Beat the Heat<br />
                    40% OFF EVERYTHING
                </h2>

                <p className="summer-description">
                    The sun is out and so are the savings! Get <strong>40% discount</strong> on all premium plans.
                    Experience the ultimate AI power this summer.
                </p>

                <div className="summer-models-grid">
                    <div className="summer-model-card">
                        <div className="summer-model-icon">
                            <Zap size={30} color="#FFD700" strokeWidth={2.5} />
                        </div>
                        <span className="summer-model-name">GPT-5.2</span>
                        <span className="summer-model-type">Super Fast</span>
                    </div>

                    <div className="summer-model-card">
                        <div className="summer-model-icon">
                            <Image size={30} color="#FF8C00" strokeWidth={2.5} />
                        </div>
                        <span className="summer-model-name">DALL-E 4</span>
                        <span className="summer-model-type">Studio Quality</span>
                    </div>

                    <div className="summer-model-card">
                        <div className="summer-model-icon">
                            <Video size={30} color="#00BFFF" strokeWidth={2.5} />
                        </div>
                        <span className="summer-model-name">Sora-2 Pro</span>
                        <span className="summer-model-type">Pro Cinema</span>
                    </div>
                </div>

                <button className="summer-claim-btn" onClick={handleClaim}>
                    Claim Summer Deal
                    <ArrowRight size={22} strokeWidth={3} />
                </button>

                <p style={{ marginTop: '24px', fontSize: '13px', color: '#94a3b8', textAlign: 'center', fontWeight: '600' }}>
                    🌊 Catch the wave before it's gone! 🌊
                </p>
            </div>
        </div>,
        document.body
    );
};

export default SummerSaleModal;
