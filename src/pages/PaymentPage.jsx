import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ParticlesBackground from '../components/ParticlesBackground';
import SEO from '../components/SEO';
import { CreditCard, Smartphone, Building2, Upload, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const PaymentPage = () => {
    const { theme } = useTheme();
    const location = useLocation();
    const navigate = useNavigate();
    const { plan, price, billingCycle } = location.state || { plan: 'Pro', price: '$11', billingCycle: 'monthly' };
    const { user } = useAuth();

    const [selectedStep, setSelectedStep] = useState(1); // 1: Bank Details, 2: Upload Proof
    const [file, setFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreviewUrl(URL.createObjectURL(selectedFile));
            setError('');
        }
    };

    const handleSubmit = async () => {
        if (!file) {
            setError('Please upload a screenshot of your payment first.');
            return;
        }

        setIsSubmitting(true);
        setError('');

        try {
            const formData = new FormData();
            formData.append('file', file);
            formData.append('userId', user?.id || 'unknown');
            formData.append('userEmail', user?.email || 'unknown');
            formData.append('userName', user?.name || 'unknown');
            formData.append('plan', plan);
            formData.append('price', price);
            formData.append('billingCycle', billingCycle);
            formData.append('timestamp', new Date().toISOString());

            const response = await fetch('https://n8n.srv1196219.hstgr.cloud/webhook/confirm-payment', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error('Failed to submit proof.');
            }

            setIsSuccess(true);
            setTimeout(() => {
                navigate('/home');
            }, 3000);
        } catch (err) {
            console.error('Payment submission error:', err);
            setError('Failed to submit proof. Please try again or contact support.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={pageWrapperStyle}>
            <SEO title="Payment" />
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

            <main style={mainContentStyle}>
                <div style={containerStyle}>
                    <div style={headerSectionStyle}>
                        <h1 style={titleStyle}>Upgrade to {plan} {billingCycle === 'yearly' ? '(Yearly)' : '(Monthly)'}</h1>
                        <p style={subtitleStyle}>Complete your payment of <b>{price}</b> {billingCycle === 'yearly' ? 'for 1 year' : 'for 1 month'} to activate your {plan} features.</p>
                    </div>

                    <div style={stepperStyle}>
                        <div style={{ ...stepStyle, color: selectedStep === 1 ? '#00c972' : '#94a3b8' }}>1. Select Payment Method</div>
                        <ChevronRight size={20} style={{ color: '#334155' }} />
                        <div style={{ ...stepStyle, color: selectedStep === 2 ? '#00c972' : '#94a3b8' }}>2. Upload Screenshot</div>
                    </div>

                    {selectedStep === 1 ? (
                        <div style={contentFadeIn}>
                            <div style={cardGridStyle}>
                                <BankCard
                                    icon={<Smartphone color="#f59e0b" />}
                                    name="JazzCash"
                                    number="03445004983"
                                    title="MUHAMMAD ALTAF KHAN"
                                    color="#f59e0b"
                                />
                                <BankCard
                                    icon={<Smartphone color="#00c972" />}
                                    name="EasyPaisa"
                                    number="03445004983"
                                    title="MUHAMMAD ALTAF KHAN"
                                    color="#00c972"
                                />
                                <BankCard
                                    icon={<Building2 color="#15a7e0" />}
                                    name="Meezan Bank"
                                    number="03120111697815"
                                    title="Arte Analytics"
                                    iban="PK[IBAN_DETAILS]"
                                    color="#15a7e0"
                                />
                            </div>
                            <button style={primaryButtonStyle} onClick={() => setSelectedStep(2)}>
                                I have made the payment <ChevronRight size={18} />
                            </button>
                        </div>
                    ) : (
                        <div style={contentFadeIn}>
                            {!isSuccess ? (
                                <div style={uploadContainerStyle}>
                                    <h2 style={sectionTitleStyle}>Upload Payment Screenshot</h2>
                                    <p style={sectionDescStyle}>Please upload a screenshot of your transaction confirmation for verification.</p>

                                    <div style={dropzoneStyle}>
                                        <input
                                            type="file"
                                            id="fileInput"
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            style={{ display: 'none' }}
                                        />
                                        <label htmlFor="fileInput" style={{ cursor: 'pointer', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                                            {previewUrl ? (
                                                <img src={previewUrl} alt="Preview" style={previewImageStyle} />
                                            ) : (
                                                <>
                                                    <Upload size={48} color="#00c972" style={{ marginBottom: '16px' }} />
                                                    <span style={{ color: 'white', fontWeight: '600' }}>Click to upload screenshot</span>
                                                    <span style={{ color: '#94a3b8', fontSize: '12px', marginTop: '8px' }}>PNG, JPG up to 10MB</span>
                                                </>
                                            )}
                                        </label>
                                    </div>

                                    {error && <div style={errorStyle}><AlertCircle size={16} /> {error}</div>}

                                    <div style={actionButtonsStyle}>
                                        <button style={secondaryButtonStyle} onClick={() => setSelectedStep(1)}>Back</button>
                                        <button
                                            style={primaryButtonStyle}
                                            onClick={handleSubmit}
                                            disabled={isSubmitting}
                                        >
                                            {isSubmitting ? 'Submitting...' : 'Confirm Payment'}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div style={successStateStyle}>
                                    <CheckCircle2 size={80} color="#00c972" style={{ marginBottom: '24px' }} />
                                    <h2 style={titleStyle}>Payment Submitted!</h2>
                                    <p style={subtitleStyle}>Our team is verifying your payment. Your plan will be updated within 1-2 hours.</p>
                                    <button style={primaryButtonStyle} onClick={() => navigate('/home')}>Back to Home</button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>

            <Footer />

            <style>
                {`
                .waves {
                    position: relative;
                    width: 100%;
                    height: 15vh;
                    min-height: 100px;
                    max-height: 150px;
                    margin-bottom: -7px;
                }
                
                .parallax > use {
                    animation: move-forever 25s cubic-bezier(.55,.5,.45,.5) infinite;
                }
                .parallax > use:nth-child(1) {
                    animation-delay: -2s;
                    animation-duration: 7s;
                }
                .parallax > use:nth-child(2) {
                    animation-delay: -3s;
                    animation-duration: 10s;
                }
                .parallax > use:nth-child(3) {
                    animation-delay: -4s;
                    animation-duration: 13s;
                }
                .parallax > use:nth-child(4) {
                    animation-delay: -5s;
                    animation-duration: 20s;
                }
                
                @keyframes move-forever {
                    0% {
                        transform: translate3d(-90px,0,0);
                    }
                    100% {
                        transform: translate3d(85px,0,0);
                    }
                }

                @keyframes contentFadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                `}
            </style>
        </div>
    );
};

const BankCard = ({ icon, name, number, title, iban, color }) => (
    <div style={{ ...bankCardStyle, border: `1px solid ${color}33` }}>
        <div style={bankCardHeaderStyle}>
            {icon}
            <span style={{ fontWeight: '700', color: 'white', fontSize: '18px' }}>{name}</span>
        </div>
        <div style={bankDetailItemStyle}>
            <span style={detailLabelStyle}>Account Number</span>
            <span style={detailValueStyle}>{number}</span>
        </div>
        <div style={bankDetailItemStyle}>
            <span style={detailLabelStyle}>Account Name</span>
            <span style={detailValueStyle}>{title}</span>
        </div>
        {iban && (
            <div style={bankDetailItemStyle}>
                <span style={detailLabelStyle}>IBAN</span>
                <span style={{ ...detailValueStyle, fontSize: '12px' }}>{iban}</span>
            </div>
        )}
        <div style={{ ...bankCardStatusStyle, backgroundColor: `${color}11`, color: color }}>
            Active Method
        </div>
    </div>
);

// Styles
const pageWrapperStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--bg-main)',
    color: 'white',
    fontFamily: 'Inter, sans-serif',
    position: 'relative',
    overflow: 'hidden'
};

const mainContentStyle = {
    flex: 1,
    padding: '100px 20px 60px',
    position: 'relative',
    zIndex: 1
};

const containerStyle = {
    maxWidth: '900px',
    margin: '0 auto',
    backgroundColor: 'var(--bg-card)',
    borderRadius: '32px',
    border: '1px solid var(--border-color)',
    backdropFilter: 'blur(20px)',
    padding: '60px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
};

const headerSectionStyle = {
    textAlign: 'center',
    marginBottom: '40px'
};

const titleStyle = {
    fontSize: '36px',
    fontWeight: '800',
    background: 'linear-gradient(135deg, #00c972 0%, #15a7e0 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '16px'
};

const subtitleStyle = {
    color: '#94a3b8',
    fontSize: '18px',
    lineHeight: '1.6'
};

const stepperStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '20px',
    marginBottom: '50px'
};

const stepStyle = {
    fontSize: '14px',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '1px'
};

const cardGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '24px',
    marginBottom: '40px'
};

const bankCardStyle = {
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderRadius: '24px',
    padding: '24px',
    position: 'relative',
    transition: 'transform 0.3s ease',
    ':hover': { transform: 'translateY(-5px)' }
};

const bankCardHeaderStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '20px'
};

const bankDetailItemStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    marginBottom: '16px'
};

const detailLabelStyle = {
    color: '#64748b',
    fontSize: '11px',
    fontWeight: '700',
    textTransform: 'uppercase'
};

const detailValueStyle = {
    color: 'white',
    fontSize: '16px',
    fontWeight: '600'
};

const bankCardStatusStyle = {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '10px',
    fontWeight: '800',
    textTransform: 'uppercase'
};

const primaryButtonStyle = {
    width: '100%',
    padding: '18px',
    borderRadius: '16px',
    border: 'none',
    background: 'linear-gradient(135deg, #00c972 0%, #00a85e 100%)',
    color: 'white',
    fontWeight: '700',
    fontSize: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    cursor: 'pointer',
    boxShadow: '0 10px 20px rgba(0, 201, 114, 0.2)'
};

const secondaryButtonStyle = {
    padding: '18px 32px',
    borderRadius: '16px',
    border: '1px solid rgba(255,255,255,0.1)',
    background: 'rgba(255,255,255,0.05)',
    color: 'white',
    fontWeight: '600',
    cursor: 'pointer'
};

const uploadContainerStyle = {
    textAlign: 'center'
};

const sectionTitleStyle = {
    fontSize: '24px',
    marginBottom: '8px'
};

const sectionDescStyle = {
    color: '#94a3b8',
    marginBottom: '32px'
};

const dropzoneStyle = {
    border: '2px dashed rgba(0, 201, 114, 0.3)',
    borderRadius: '24px',
    height: '300px',
    backgroundColor: 'rgba(0, 201, 114, 0.05)',
    marginBottom: '32px',
    overflow: 'hidden'
};

const previewImageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'contain'
};

const actionButtonsStyle = {
    display: 'flex',
    gap: '16px'
};

const errorStyle = {
    color: '#ef4444',
    fontSize: '14px',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    justifyContent: 'center'
};

const successStateStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    padding: '40px 0'
};

const contentFadeIn = {
    animation: 'contentFadeIn 0.5s ease-out'
};

const wavesContainerStyle = {
    position: 'fixed',
    bottom: 0,
    left: 0,
    width: '100%',
    zIndex: 0,
    opacity: 0.8
};

export default PaymentPage;
