import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import ParticlesBackground from '../components/ParticlesBackground';
import SEO from '../components/SEO';
import OfferBanner from '../components/OfferBanner';
import PaymentModal from '../components/PaymentModal';
import { useAuth } from '../context/AuthContext';
import { Check, Star, Zap, Shield, Database, MessageSquare, Image, FileText, Video, Mic } from 'lucide-react';

const MODEL_CREDITS = {
    // Text Models (Per 1k tokens)
    'gpt-5.2': { cost: 6, unit: '1k tokens' },
    'gpt-5 mini': { cost: 1, unit: '1k tokens' },
    'gemini 3.1 pro': { cost: 6, unit: '1k tokens' },
    'gemini 2.5 flash': { cost: 3, unit: '1k tokens' },
    'claude opus 4.6': { cost: 8, unit: '1k tokens' },
    'claude sonnet 4.6': { cost: 4, unit: '1k tokens' },
    'gpt-4o': { cost: 5, unit: '1k tokens' },
    'gpt-4o-mini': { cost: 1, unit: '1k tokens' },
    'gemini 2.5 pro': { cost: 5, unit: '1k tokens' },
    'gemini 1.5 pro': { cost: 4, unit: '1k tokens' },

    // Image Models (Per Image)
    'gpt-image-1': { cost: 20, unit: 'image' },
    'gpt-image-1.5': { cost: 25, unit: 'image' },
    'nano banana 2': { cost: 18, unit: 'image' },
    'nano banana': { cost: 35, unit: 'image' },
    'nano banana pro': { cost: 22, unit: 'image' },

    // Video Models (Per 5 sec video)
    'sora-2': { cost: 200, unit: '5 sec video' },
    'sora-2 pro': { cost: 350, unit: '5 sec video' },
    'veo 3.1': { cost: 300, unit: '5 sec video' },
    'nano banana pro (video)': { cost: 150, unit: '5 sec video' },
    'nan banana pro': { cost: 150, unit: '5 sec video' },

    // Document Analysis (Per 10 pages)
    'gpt-4o-mini (analysis)': { cost: 10, unit: '10 pages' },
    'gpt-4o (analysis)': { cost: 25, unit: '10 pages' },
    'gemini 1.5 pro (analysis)': { cost: 20, unit: '10 pages' },
    'gemini 2.5 pro (analysis)': { cost: 30, unit: '10 pages' },

    // Audio to text models (per 10 minutes)
    'whisper-1': { cost: 8, unit: '10 min audio' },
    'gemini speech-to-text pro': { cost: 10, unit: '10 min audio' },

    // PDF Generation Models (per document 10 pages)
    'gpt-4o (pdf)': { cost: 20, unit: '10 pages' },
    'gemini 2.5 pro (pdf)': { cost: 25, unit: '10 pages' }
};

// Brand Colors
const brandGreen = '#00c972';
const brandCyan = '#15a7e0';
const brandGradient = 'linear-gradient(90deg, #00c972, #00ea87, #15a7e0)';

const PricingPage = () => {
    const { user, updatePlan } = useAuth();
    const navigate = useNavigate();
    const [billingCycle, setBillingCycle] = useState('monthly');
    const [modalData, setModalData] = useState({ show: false, plan: '', price: '' });

    const handleUpgrade = (planName) => {
        if (!user) {
            navigate('/login');
            return;
        }

        // Navigate to payment page for Pro and Ultimate
        if (planName === 'Pro' || planName === 'Ultimate') {
            let displayPrice;
            if (billingCycle === 'monthly') {
                displayPrice = planName === 'Pro' ? '$10' : '$20';
            } else {
                // Total yearly payment
                displayPrice = planName === 'Pro' ? '$108' : '$216';
            }

            navigate('/payment', { state: { plan: planName, price: displayPrice, billingCycle } });
            return;
        }

        updatePlan(planName.toLowerCase());
    };

    const handlePaymentSuccess = () => {
        updatePlan(modalData.plan.toLowerCase());
        setModalData({ show: false, plan: '', price: '' });
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#0f172a', fontFamily: "'Outfit', sans-serif" }}>
            <SEO title="Pricing" />
            <OfferBanner />
            <ParticlesBackground background="rgba(15, 23, 42, 0.9)" />
            <div style={{ position: 'relative', zIndex: 10 }}>
                <Header />
            </div>

            <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 1, padding: '60px 20px' }}>

                {/* Hero Section */}
                <div style={{ textAlign: 'center', marginBottom: '60px', maxWidth: '800px' }}>
                    <h1 style={{
                        fontSize: '56px', fontWeight: '900', marginBottom: '20px',
                        background: brandGradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        fontFamily: "'Outfit', sans-serif", letterSpacing: '-0.02em'
                    }}>
                        Choose Your Power
                    </h1>
                    <p style={{ fontSize: '20px', color: '#94a3b8', marginBottom: '40px', fontWeight: '300' }}>
                        Access the world's best AI models. Scale as you grow.
                    </p>

                    {/* Billing Cycle Toggle */}
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '20px',
                        background: 'rgba(30, 41, 59, 0.6)',
                        backdropFilter: 'blur(10px)',
                        padding: '8px',
                        borderRadius: '50px',
                        border: `1px solid rgba(0, 201, 114, 0.3)`,
                        boxShadow: `0 8px 32px rgba(0, 201, 114, 0.15)`
                    }}>
                        <button
                            onClick={() => setBillingCycle('monthly')}
                            style={{
                                padding: '12px 32px',
                                borderRadius: '50px',
                                border: 'none',
                                background: billingCycle === 'monthly'
                                    ? brandGradient
                                    : 'transparent',
                                color: billingCycle === 'monthly' ? '#fff' : '#94a3b8',
                                fontWeight: '700',
                                fontSize: '16px',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                transform: billingCycle === 'monthly' ? 'scale(1.05)' : 'scale(1)',
                                boxShadow: billingCycle === 'monthly' ? `0 4px 20px rgba(0, 201, 114, 0.4)` : 'none'
                            }}
                        >
                            Monthly
                        </button>
                        <button
                            onClick={() => setBillingCycle('yearly')}
                            style={{
                                padding: '12px 32px',
                                borderRadius: '50px',
                                border: 'none',
                                background: billingCycle === 'yearly'
                                    ? 'linear-gradient(135deg, #00c972, #00a85e)'
                                    : 'transparent',
                                color: billingCycle === 'yearly' ? '#fff' : '#94a3b8',
                                fontWeight: '700',
                                fontSize: '16px',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                position: 'relative',
                                transform: billingCycle === 'yearly' ? 'scale(1.05)' : 'scale(1)',
                                boxShadow: billingCycle === 'yearly' ? '0 4px 20px rgba(0, 201, 114, 0.4)' : 'none'
                            }}
                        >
                            Yearly
                            <span style={{
                                position: 'absolute',
                                top: '-40px',
                                right: '-40px',
                                background: 'linear-gradient(135deg, #FFD700, #FF8C00)',
                                color: '#000',
                                fontSize: '11px',
                                fontWeight: '900',
                                padding: '6px 14px',
                                borderRadius: '12px',
                                boxShadow: '0 4px 15px rgba(255, 140, 0, 0.5)',
                                animation: 'pulse 2s infinite',
                                whiteSpace: 'nowrap'
                            }}>
                                Summer Sale Offer: SAVE 40%
                            </span>
                        </button>
                    </div>
                </div>

                {/* Pricing Cards Container */}
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '30px', maxWidth: '1400px', width: '100%' }}>

                    {/* Free Plan */}
                    <PricingCard
                        title="Free"
                        price="$0"
                        description="Essential AI for everyone."
                        isActive={user?.plan === 'free'}
                        onAction={() => handleUpgrade('Free')}
                        btnText={user?.plan === 'free' ? 'Current Plan' : 'Downgrade to Free'}
                        btnColor="#334155"
                        gradient="linear-gradient(180deg, #1e293b 0%, #0f172a 100%)"
                        borderColor="rgba(255,255,255,0.1)"
                    >
                        <FeatureItem text="100 AI Credits" highlighted />
                        <CategorySection icon={<MessageSquare size={16} />} title="Chat" models={['GPT-5 mini', 'Gemini 2.5 Flash', 'Claude Sonnet 4.6']} />

                        <div style={{ marginTop: '24px', background: 'rgba(15, 23, 42, 0.4)', padding: '16px', borderRadius: '16px', border: '1px dashed rgba(255,255,255,0.1)' }}>
                            <span style={{ fontSize: '10px', fontWeight: '800', color: '#64748b', display: 'block', marginBottom: '12px', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                Premium Restrictions
                            </span>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', opacity: 0.4 }}>
                                    <Image size={14} color="#94a3b8" />
                                    <span style={{ color: '#94a3b8', fontSize: '12px' }}>Image Generation</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', opacity: 0.4 }}>
                                    <Video size={14} color="#94a3b8" />
                                    <span style={{ color: '#94a3b8', fontSize: '12px' }}>Video Generation</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', opacity: 0.4 }}>
                                    <FileText size={14} color="#94a3b8" />
                                    <span style={{ color: '#94a3b8', fontSize: '12px' }}>Document Analysis & Generation</span>
                                </div>
                            </div>
                            <p style={{ fontSize: '12px', color: '#ef4444', textAlign: 'center', fontWeight: '800', fontStyle: 'italic', letterSpacing: '-0.02em', lineHeight: '1.4' }}>
                                Advanced models not supported.
                            </p>
                        </div>

                        <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                            <p style={{ fontSize: '13px', color: '#94a3b8', fontStyle: 'italic', lineHeight: '1.5' }}>
                                <Star size={12} color="#fbbf24" style={{ display: 'inline', marginRight: '5px' }} />
                                If you want to use advanced models, buy the Pro plan.
                            </p>
                        </div>
                    </PricingCard>

                    {/* Pro Plan */}
                    <PricingCard
                        title="Pro"
                        price={billingCycle === 'monthly' ? '$10' : '$9'}
                        description="Powerhouse models for creators."
                        isActive={user?.plan === 'pro'}
                        onAction={() => handleUpgrade('Pro')}
                        btnText={user?.plan === 'pro' ? 'Current Plan' : 'Upgrade to Pro'}
                        btnColor={brandGreen}
                        gradient="linear-gradient(180deg, rgba(0, 201, 114, 0.05) 0%, #0f172a 100%)"
                        borderColor={brandGreen}
                        billingCycle={billingCycle}
                        originalPrice={billingCycle === 'monthly' ? '$50' : '$600'}
                    >
                        <FeatureItem text="3000 Premium Credits" highlighted />
                        <CategorySection icon={<MessageSquare size={16} color={brandCyan} />} title="Text AI" models={['GPT-5.2', 'GPT-5 Mini', 'Gemini 3.1 Pro', 'Gemini 2.5 Flash', 'Claude Opus 4.6', 'Claude Sonnet 4.6']} />
                        <CategorySection icon={<Image size={16} color={brandGreen} />} title="Image AI" models={['GPT-Image-1.5', 'GPT-Image-1', 'Nano Banana 2', 'Nano Banana Pro']} />
                        <CategorySection icon={<Video size={16} color={brandGreen} />} title="Video AI" models={['Sora-2', 'Sora-2 Pro', 'Nano Banana Pro', 'Veo 3.1']} />
                        <CategorySection icon={<Mic size={16} color={brandCyan} />} title="Speech-to-Text" models={['Whisper-1', 'Gemini Speech-to-text Pro']} />
                        <CategorySection icon={<FileText size={16} color={brandGreen} />} title="Doc Analyzing" models={['GPT-4o', 'GPT-4o-Mini', 'Gemini 2.5 Pro', 'Gemini 1.5 Pro']} />
                        <CategorySection icon={<Database size={16} color={brandCyan} />} title="Doc Gen" models={['GPT-4o', 'Gemini 2.5 Pro']} />
                        <FeatureItem text="Commercial Usage Rights" />
                        <FeatureItem text="Priority Support" />
                    </PricingCard>

                    {/* Ultimate Plan */}
                    <PricingCard
                        title="Ultimate"
                        price={billingCycle === 'monthly' ? '$20' : '$18'}
                        description="The ultimate AI experience."
                        isPopular={true}
                        isActive={user?.plan === 'ultimate'}
                        onAction={() => handleUpgrade('Ultimate')}
                        btnText={user?.plan === 'ultimate' ? 'Current Plan' : 'Go Ultimate'}
                        btnColor={brandCyan}
                        gradient={`linear-gradient(180deg, rgba(21, 167, 224, 0.1) 0%, #0f172a 100%)`}
                        borderColor={brandCyan}
                        billingCycle={billingCycle}
                        originalPrice={billingCycle === 'monthly' ? '$60' : '$720'}
                    >
                        <FeatureItem text="5000 Premium Credits" highlighted />
                        <div style={{ background: `rgba(21, 167, 224, 0.1)`, padding: '12px', borderRadius: '12px', border: `1px solid rgba(21, 167, 224, 0.2)`, marginBottom: '4px' }}>
                            <span style={{ fontSize: '11px', color: brandCyan, fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>ULTRA-LOW LATENCY</span>
                            <span style={{ fontSize: '13px', color: '#fff' }}>Access to reserved elite compute clusters for instant responses.</span>
                        </div>
                        <CategorySection icon={<Star size={16} color={brandCyan} />} title="Text AI" models={['GPT-5.2', 'GPT-5 Mini', 'Gemini 3.1 Pro', 'Gemini 2.5 Flash', 'Claude Opus 4.6', 'Claude Sonnet 4.6']} />
                        <CategorySection icon={<Image size={16} color={brandCyan} />} title="Image & Video" models={['GPT-Image-1.5', 'Nano Banana 2', 'Sora-2 Pro', 'Veo 3.1']} />
                        <CategorySection icon={<Zap size={16} color={brandCyan} />} title="Exclusive Access" models={['Whisper-1', 'GPT-4o', 'Gemini 2.5 Pro']} />
                        <FeatureItem text="All Pro Features Included" highlighted />
                        <FeatureItem text="Priority Beta Access" />
                        <FeatureItem text="Dedicated API Sandbox" />
                    </PricingCard>

                    {/* Enterprise Plan */}
                    <PricingCard
                        title="Enterprise"
                        price="Custom"
                        description="Tailored for large teams."
                        onAction={() => window.location.href = 'mailto:sales@arteanalytics.com'}
                        btnText="Contact Sales"
                        btnColor={brandGreen}
                        gradient={`linear-gradient(180deg, rgba(0, 201, 114, 0.05) 0%, #0f172a 100%)`}
                        borderColor={brandGreen}
                    >
                        <div style={{ background: 'rgba(0, 201, 114, 0.1)', padding: '15px', borderRadius: '12px', marginBottom: '20px', border: `1px solid rgba(0, 201, 114, 0.3)` }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                                <Database size={18} color={brandGreen} />
                                <span style={{ fontWeight: 'bold', color: '#fff' }}>Custom Knowledge Base</span>
                            </div>
                            <p style={{ fontSize: '13px', color: '#cbd5e1' }}>Train AI on your company data securely.</p>
                        </div>
                        <CategorySection icon={<Shield size={16} />} title="Security" models={['SSO / SAML', 'Audit Logs', 'Private Deployment']} />
                        <FeatureItem text="Dedicated Account Manager" />
                        <FeatureItem text="24/7 Phone Support" />
                    </PricingCard>

                </div>
            </main>

            {/* Payment Modal */}
            {modalData.show && (
                <PaymentModal
                    plan={modalData.plan}
                    price={modalData.price}
                    onClose={() => setModalData({ show: false, plan: '', price: '' })}
                    onConfirm={handlePaymentSuccess}
                />
            )}
        </div>
    );
};

const PricingCard = ({ title, price, description, isPopular, isActive, onAction, btnText, btnColor, gradient, borderColor, billingCycle, originalPrice, children }) => (
    <div style={{
        flex: '1 1 350px',
        maxWidth: '400px',
        background: gradient,
        borderRadius: '24px',
        padding: '30px',
        border: `1px solid ${borderColor}`,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: isPopular ? `0 0 40px ${borderColor}30` : 'none',
        transform: isPopular ? 'scale(1.02)' : 'scale(1)',
        zIndex: isPopular ? 2 : 1
    }}>
        {isPopular && (
            <div style={{
                position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
                background: borderColor, color: '#000', padding: '6px 16px', borderRadius: '20px',
                fontSize: '12px', fontWeight: '800', letterSpacing: '0.05em'
            }}>
                MOST POPULAR
            </div>
        )}

        <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '28px', fontWeight: 'bold', color: 'white', marginBottom: '8px' }}>{title}</h3>
            <p style={{ color: '#94a3b8', fontSize: '14px' }}>{description}</p>
        </div>

        <div style={{ marginBottom: '30px' }}>
            {originalPrice && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <span style={{
                        fontSize: '20px',
                        fontWeight: '600',
                        color: '#64748b',
                        textDecoration: 'line-through',
                        opacity: 0.6
                    }}>
                        {originalPrice}
                    </span>
                    <span style={{
                        background: 'linear-gradient(135deg, #FFD700, #FF8C00)',
                        color: '#000',
                        fontSize: '11px',
                        fontWeight: '900',
                        padding: '4px 10px',
                        borderRadius: '12px',
                        boxShadow: '0 4px 15px rgba(255, 140, 0, 0.4)',
                        animation: 'pulse 2s infinite'
                    }}>
                        🔥 SUMMER SALE
                    </span>
                </div>
            )}
            <div style={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px' }}>
                <span style={{ fontSize: '48px', fontWeight: '800', color: 'white' }}>{price}</span>
                {price !== 'Custom' && (
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ color: '#64748b', fontSize: '16px' }}>/month</span>
                        {billingCycle === 'yearly' && (
                            <div style={{ display: 'flex', flexDirection: 'column', marginTop: '2px' }}>
                                <span style={{ color: '#00c972', fontSize: '12px', fontWeight: '700' }}>
                                    billed yearly
                                </span>
                                <span style={{ color: '#94a3b8', fontSize: '11px', fontWeight: '500' }}>
                                    ({title === 'Pro' ? '$108' : '$216'}/year)
                                </span>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '30px' }}>
            {children}
        </div>

        <button
            onClick={onAction}
            disabled={isActive}
            style={{
                width: '100%',
                padding: '16px',
                borderRadius: '12px',
                border: 'none',
                background: isActive ? '#334155' : btnColor,
                color: isActive ? '#94a3b8' : 'white',
                fontWeight: '700',
                fontSize: '15px',
                cursor: isActive ? 'default' : 'pointer',
                transition: 'transform 0.2s',
                opacity: isActive ? 0.7 : 1
            }}
            onMouseOver={e => !isActive && (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseOut={e => !isActive && (e.currentTarget.style.transform = 'translateY(0)')}
        >
            {btnText}
        </button>
    </div>
);

const CategorySection = ({ icon, title, models }) => {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    return (
        <div style={{ marginBottom: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                {icon}
                <span style={{ fontSize: '13px', fontWeight: '600', color: '#e2e8f0', textTransform: 'uppercase' }}>{title}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {models.map((m, i) => {
                    let modelKey = m.toLowerCase().trim();
                    if (title === "Video AI" && modelKey === "nano banana pro") modelKey = "nano banana pro (video)";
                    if (title === "Doc Analyzing") modelKey += " (analysis)";
                    if (title === "Doc Gen") modelKey += " (pdf)";

                    const info = MODEL_CREDITS[modelKey];

                    return (
                        <div
                            key={i}
                            onMouseEnter={() => setHoveredIndex(i)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            style={{
                                position: 'relative',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px',
                                fontSize: '11px',
                                color: '#cbd5e1',
                                background: 'rgba(255,255,255,0.08)',
                                padding: '3px 10px',
                                borderRadius: '20px',
                                cursor: 'help',
                                transition: 'all 0.2s ease',
                                border: '1px solid rgba(255,255,255,0.05)'
                            }}
                            className="model-tag"
                        >
                            <div style={{
                                width: '6px',
                                height: '6px',
                                borderRadius: '50%',
                                border: '1px solid currentColor',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <div style={{ width: '2px', height: '2px', borderRadius: '50%', background: 'currentColor' }} />
                            </div>
                            {m}

                            {/* Tooltip positioned at the top */}
                            {hoveredIndex === i && info && (
                                <div style={{
                                    position: 'absolute',
                                    bottom: '100%',
                                    left: '50%',
                                    transform: 'translateX(-50%) translateY(-10px)',
                                    background: 'rgba(15, 23, 42, 0.95)',
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(0, 201, 114, 0.3)',
                                    padding: '6px 10px',
                                    borderRadius: '6px',
                                    zIndex: 10000,
                                    pointerEvents: 'none',
                                    boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                                    animation: 'tooltipFadeIn 0.2s ease-out',
                                    whiteSpace: 'nowrap',
                                    textAlign: 'center'
                                }}>
                                    <div style={{ fontSize: '11px', fontWeight: '800', color: '#00c972' }}>
                                        {info.cost} Credits
                                    </div>
                                    <div style={{ fontSize: '9px', color: '#94a3b8' }}>
                                        per {info.unit}
                                    </div>
                                    {/* Small arrow */}
                                    <div style={{
                                        position: 'absolute',
                                        top: '100%',
                                        left: '50%',
                                        transform: 'translateX(-50%)',
                                        borderLeft: '5px solid transparent',
                                        borderRight: '5px solid transparent',
                                        borderTop: '5px solid rgba(15, 23, 42, 0.95)'
                                    }} />
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <style>
                {`
                .model-tag:hover {
                    background: rgba(0, 201, 114, 0.15) !important;
                    color: white !important;
                    border-color: rgba(0, 201, 114, 0.3) !important;
                    transform: translateY(-1px);
                    z-index: 1001;
                }
                @keyframes tooltipFadeIn {
                    from { opacity: 0; transform: translateX(-50%) translateY(0); }
                    to { opacity: 1; transform: translateX(-50%) translateY(-10px); }
                }
                `}
            </style>
        </div>
    );
};

const FeatureItem = ({ text, highlighted }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Check size={16} color={highlighted ? '#00c972' : '#64748b'} />
        <span style={{ color: highlighted ? 'white' : '#94a3b8', fontSize: '14px', fontWeight: highlighted ? '600' : '400' }}>{text}</span>
    </div>
);

export default PricingPage;
