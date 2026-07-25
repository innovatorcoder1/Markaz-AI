import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ParticlesBackground from '../components/ParticlesBackground';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import SEO from '../components/SEO';
import {
    Users,
    Link as LinkIcon,
    TrendingUp,
    Wallet,
    CheckCircle2,
    HelpCircle,
    Zap,
    Menu,
    X,
    ChevronDown,
    Copy,
    LineChart,
    ShieldCheck,
    ArrowRight,
    Search,
    Download,
    ExternalLink,
    BarChart3,
    LifeBuoy,
    Loader2,
    MousePointer2,
    Users2
} from 'lucide-react';

// Brand Colors & Constants
const brandGreen = '#00c972';
const brandLightGreen = '#00ea87';
const brandCyan = '#15a7e0';
const brandPurple = 'rgba(168, 85, 247, 0.5)';
const brandGradient = 'linear-gradient(90deg, #00c972, #00ea87, #15a7e0)';

const AffiliatePage = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [applicationStatus, setApplicationStatus] = useState(null); // 'pending', 'approved', 'rejected'
    const [isLoadingStatus, setIsLoadingStatus] = useState(true);
    const [error, setError] = useState(null);
    const [copied, setCopied] = useState(false);
    const [showStatsModal, setShowStatsModal] = useState(false);
    const [stats, setStats] = useState({
        total_clicks: 0,
        total_signups: 0,
        total_earnings: 0.00,
        pending_payout: 0.00
    });
    const [isFetchingStats, setIsFetchingStats] = useState(false);

    useEffect(() => {
        const fetchStatus = async () => {
            if (!user) {
                setIsLoadingStatus(false);
                return;
            }

            try {
                const { data, error: statusError } = await supabase
                    .from('affiliate_applications')
                    .select('status')
                    .eq('user_id', user.id)
                    .maybeSingle();

                if (statusError) throw statusError;

                if (data) {
                    setApplicationStatus(data.status);
                    if (data.status === 'pending') setIsSubmitted(true);
                }
            } catch (err) {
                console.error('Error fetching application status:', err);
            } finally {
                setIsLoadingStatus(false);
            }
        };

        fetchStatus();
    }, [user]);

    const handleBecomePartner = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        setIsSubmitting(true);
        setError(null);

        try {
            const { error: insertError } = await supabase
                .from('affiliate_applications')
                .insert([
                    {
                        user_id: user.id,
                        email: user.email,
                        status: 'pending'
                    }
                ]);

            if (insertError) throw insertError;

            setIsSubmitted(true);
            setApplicationStatus('pending');
        } catch (err) {
            console.error('Error submitting application:', err);
            setError('Failed to submit application. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCopyLink = () => {
        const userName = user?.name ? user.name.replace(/\s+/g, '').toLowerCase() : 'user';
        const baseUrl = window.location.origin;
        const link = `${baseUrl}/signup?ref=${userName}_${user?.id}`;
        navigator.clipboard.writeText(link);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const fetchStats = async () => {
        if (!user) return;
        setIsFetchingStats(true);
        try {
            const { data, error: statsError } = await supabase
                .from('affiliate_stats')
                .select('*')
                .eq('user_id', user.id)
                .maybeSingle();

            if (statsError) throw statsError;

            if (data) {
                setStats(data);
            } else {
                // If no stats row exists yet, try to create one or just use defaults
                console.log('No stats row found for user');
            }
        } catch (err) {
            console.error('Error fetching affiliate stats:', err);
        } finally {
            setIsFetchingStats(false);
        }
    };

    const openStatsModal = () => {
        setShowStatsModal(true);
        fetchStats();
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#0f172a', color: 'white', fontFamily: "'Outfit', sans-serif", position: 'relative' }}>
            <SEO title="Affiliate Program" />
            <ParticlesBackground />

            <div style={{ position: 'relative', zIndex: 20 }}>
                <Header />
            </div>

            <main style={{ flex: 1, position: 'relative', zIndex: 10 }}>
                {/* Hero Section */}
                <section style={heroSectionStyle}>
                    <div style={containerStyle}>
                        <div style={{ textAlign: 'center', maxWidth: '900px', margin: '0 auto' }}>
                            <div style={badgeStyle}>
                                <Zap size={14} fill={brandGreen} />
                                <span>MARKAZ AI PARTNER PROGRAM</span>
                            </div>
                            <h1 style={heroTitleStyle}>
                                Earn up to <span style={{ ...gradientTextStyle, position: 'relative', zIndex: 10 }}>30% Recurring</span> Commission
                            </h1>
                            <p style={heroSubtitleStyle}>
                                Join our network of thousands of partners. Promote Markaz AI's world-class platform and get paid for every referral. Free to join, no limits on your earnings.
                            </p>

                            {applicationStatus === 'approved' ? (
                                <div style={{ ...dashboardCardStyle, background: 'rgba(0, 201, 114, 0.05)', border: `1px solid ${brandGreen}` }}>
                                    <h3 style={{ fontSize: '28px', fontWeight: '900', marginBottom: '16px', color: '#ffffff', fontFamily: "'Outfit', sans-serif" }}>Welcome Back, Partner!</h3>
                                    <p style={{ color: '#94a3b8', marginBottom: '32px', fontSize: '16px' }}>Your account is active. Share your link and monitor your earnings below.</p>

                                    <div style={linkContainerStyle}>
                                        <div style={linkLabelStyle}>Your Referral Link</div>
                                        <div style={{ ...linkBoxStyle, background: 'rgba(5, 5, 41, 0.5)', borderColor: 'rgba(0, 201, 114, 0.2)' }}>
                                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: brandGreen }}>
                                                {window.location.origin}/signup?ref={user?.name ? user.name.replace(/\s+/g, '').toLowerCase() : 'user'}_{user?.id}
                                            </span>
                                            <button onClick={handleCopyLink} style={{ ...copyBtnStyle, color: brandGreen }}>
                                                {copied ? <CheckCircle2 size={18} /> : <Copy size={18} />}
                                            </button>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '32px' }}>
                                        <button style={primaryBtnStyle} onClick={openStatsModal}>
                                            <BarChart3 size={18} /> View Analytics
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div style={ctaGroupStyle}>
                                    {isLoadingStatus ? (
                                        <button style={primaryBtnStyle} disabled>
                                            Checking Status... <Loader2 size={20} className="animate-spin" />
                                        </button>
                                    ) : applicationStatus === 'pending' || isSubmitted ? (
                                        <button style={{ ...primaryBtnStyle, background: 'rgba(0, 201, 114, 0.1)', border: `1px solid ${brandGreen}`, color: brandGreen, boxShadow: 'none' }} disabled>
                                            Application Pending <CheckCircle2 size={20} />
                                        </button>
                                    ) : (
                                        <button
                                            style={primaryBtnStyle}
                                            onClick={handleBecomePartner}
                                            disabled={isSubmitting}
                                        >
                                            {isSubmitting ? (
                                                <>Processing... <Loader2 size={20} className="animate-spin" /></>
                                            ) : (
                                                <>Become a Partner <ArrowRight size={20} /></>
                                            )}
                                        </button>
                                    )}
                                    <button style={secondaryBtnStyle} onClick={() => document.getElementById('how-it-works').scrollIntoView({ behavior: 'smooth' })}>
                                        Learn More
                                    </button>
                                </div>
                            )}
                            {error && <p style={{ color: '#ef4444', marginTop: '16px', fontSize: '14px' }}>{error}</p>}
                            {applicationStatus === 'pending' && !isLoadingStatus && (
                                <p style={{ color: '#94a3b8', marginTop: '16px', fontSize: '14px' }}>
                                    We're reviewing your application. You'll see your dashboard here once approved.
                                </p>
                            )}
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section style={statsSectionStyle}>
                    <div style={containerStyle}>
                        <div style={statsGridStyle}>
                            <StatCard number="10-30%" label="Recurring Commission" />
                            <StatCard number="15 Days" label="Cookie Duration" />
                            <StatCard number="$0" label="Registration Fee" />
                            <StatCard number="Monthly" label="Payout Schedule" />
                        </div>
                    </div>
                </section>

                {/* Tiered Commission Section */}
                <section style={{ ...sectionStyle, background: 'rgba(0, 201, 114, 0.05)' }}>
                    <div style={containerStyle}>
                        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                            <h2 style={sectionTitleStyle}>Maximize Your Potential</h2>
                            <p style={{ color: '#94a3b8', fontSize: '18px', maxWidth: '700px', margin: '0 auto' }}>
                                The more you refer, the more you earn. Our tiered structure rewards our most active partners.
                            </p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
                            <TierCard
                                tier="Starter"
                                commission="10%"
                                requirement="0 - 20 referrals/mo"
                                perks={['Standard Dashboard', '15-day Cookie', 'Monthly Payouts']}
                            />
                            <TierCard
                                tier="Pro"
                                commission="20%"
                                requirement="21 - 50 referrals/mo"
                                perks={['Priority Support', 'Early Feature Access', 'Custom Banners']}
                                highlighted={true}
                            />
                            <TierCard
                                tier="Elite"
                                commission="30%"
                                requirement="50+ referrals/mo"
                                perks={['Private Account Manager', 'Custom Payout Schedule', 'Highest Commission']}
                            />
                        </div>
                    </div>
                </section>

                {/* How it Works */}
                <section id="how-it-works" style={sectionStyle}>
                    <div style={containerStyle}>
                        <h2 style={sectionTitleStyle}>How it Works</h2>
                        <div style={stepGridStyle}>
                            <StepCard
                                icon={<Users size={32} color={brandGreen} />}
                                title="1. Join Instantly"
                                description="Sign up for free in less than 60 seconds. Our review process is fast and beginner-friendly."
                            />
                            <StepCard
                                icon={<Zap size={32} color={brandLightGreen} />}
                                title="2. Get Your Assets"
                                description="Access our library of high-converting banners, logos, and swipe files to jumpstart your promotions."
                            />
                            <StepCard
                                icon={<TrendingUp size={32} color={brandCyan} />}
                                title="3. Promote & Track"
                                description="Share your link and track your performance in real-time with our advanced affiliate dashboard."
                            />
                            <StepCard
                                icon={<Wallet size={32} color={brandGreen} />}
                                title="4. Earn Monthly"
                                description="Receive your commissions every month. Higher volume means even higher recurring tiers."
                            />
                        </div>
                    </div>
                </section>

                {/* Marketing Assets Section */}
                <section style={{ ...sectionStyle, background: 'linear-gradient(135deg, rgba(5, 5, 41, 0) 0%, rgba(0, 201, 114, 0.05) 100%)' }}>
                    <div style={containerStyle}>
                        <div style={benefitsWrapperStyle}>
                            <div style={benefitsImagePlaceholderStyle}>
                                <div style={{
                                    padding: '40px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '20px',
                                    height: '100%',
                                    justifyContent: 'center'
                                }}>
                                    <div style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                                        <div style={{ height: '40px', width: '120px', background: 'rgba(0, 201, 114, 0.3)', borderRadius: '4px', marginBottom: '12px' }}></div>
                                        <div style={{ height: '12px', width: '100%', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '4px' }}></div>
                                    </div>
                                    <div style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.1)', marginLeft: '40px' }}>
                                        <div style={{ height: '60px', width: '60px', background: 'rgba(21, 167, 224, 0.3)', borderRadius: '4px', marginBottom: '12px' }}></div>
                                        <div style={{ height: '12px', width: '80%', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '4px' }}></div>
                                    </div>
                                </div>
                            </div>
                            <div style={benefitsContentStyle}>
                                <div style={badgeStyle}>MARKETING SUPPORT</div>
                                <h2 style={{ ...sectionTitleStyle, textAlign: 'left', margin: '0 0 24px' }}>High-Converting Brand Assets</h2>
                                <p style={{ color: '#94a3b8', fontSize: '18px', marginBottom: '32px' }}>
                                    You don't need to be a designer. We provide everything you need to start promoting Markaz AI effectively.
                                </p>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                    <AssetItem icon={<Copy />} title="Banners" desc="Ready-to-use display ads" />
                                    <AssetItem icon={<ExternalLink />} title="Logos" desc="SVG & PNG formats" />
                                    <AssetItem icon={<TrendingUp />} title="Social Kit" desc="Instagram & X posts" />
                                    <AssetItem icon={<Users />} title="User Guides" desc="Product screenshots" />
                                </div>
                                <button style={{ ...secondaryBtnStyle, marginTop: '32px', width: 'fit-content' }}>
                                    Check All Assets
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Benefits Section */}
                <section style={sectionStyle}>
                    <div style={containerStyle}>
                        <h2 style={sectionTitleStyle}>Why Partner with Markaz AI?</h2>
                        <div style={stepGridStyle}>
                            <BenefitCard
                                icon={<ShieldCheck size={32} color={brandGreen} />}
                                title="Trusted Brand"
                                description="Promote the most powerful all-in-one AI platform trusted by thousands of creators."
                            />
                            <BenefitCard
                                icon={<Zap size={32} color={brandLightGreen} />}
                                title="High Conversions"
                                description="Our landing pages are optimized for maximum conversion, ensuring you get paid for your traffic."
                            />
                            <BenefitCard
                                icon={<BarChart3 size={32} color={brandCyan} />}
                                title="Real-time Tracking"
                                description="See your clicks, signups, and earnings update in real-time on your dashboard."
                            />
                            <BenefitCard
                                icon={<LifeBuoy size={32} color={brandGreen} />}
                                title="Dedicated Support"
                                description="Get expert help from our personal affiliate account managers to scale your income."
                            />
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section style={{ ...sectionStyle, background: 'rgba(30, 41, 59, 0.2)' }}>
                    <div style={containerStyle}>
                        <h2 style={sectionTitleStyle}>General Questions</h2>
                        <div style={faqGridStyle}>
                            <FAQItem
                                question="Who can join the program?"
                                answer="Anyone with a platform to promote Markaz AI can join. Whether you're a YouTuber, blogger, social media influencer, or agency, you're welcome to apply."
                            />
                            <FAQItem
                                question="How is the commission calculated?"
                                answer="We offer a tiered recurring commission. You start at 10% and can earn up to 30% based on your monthly performance. This applies to every payment your referrals make."
                            />
                            <FAQItem
                                question="What is the cookie duration?"
                                answer="We provide a 15-day cookie window. If a user clicks your link and signs up within 15 days, the referral is credited to you."
                            />
                            <FAQItem
                                question="When and how do I get paid?"
                                answer="Payouts are processed on the 15th of every month for commissions earned in the previous month. Minimum payout threshold is $50 via PayPal or Bank Transfer."
                            />
                        </div>
                        <div style={{ textAlign: 'center', marginTop: '48px' }}>
                            <button style={secondaryBtnStyle}>View All FAQs</button>
                        </div>
                    </div>
                </section>

                {/* Final CTA */}
                <section style={finalCtaSectionStyle}>
                    <div style={containerStyle}>
                        <div style={{ ...finalCtaCardStyle, background: 'linear-gradient(135deg, rgba(0, 201, 114, 0.2) 0%, rgba(5, 5, 41, 0.8) 100%)', borderColor: 'rgba(0, 201, 114, 0.3)' }}>
                            <h2 style={{ fontSize: '48px', fontWeight: '900', marginBottom: '24px', letterSpacing: '-0.02em', fontFamily: "'Outfit', sans-serif" }}>Ready to partner with us?</h2>
                            <p style={{ color: '#cbd5e1', fontSize: '20px', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px', fontWeight: '300' }}>
                                Start your journey today and build a sustainable passive income stream with Markaz AI.
                            </p>
                            {applicationStatus === 'approved' ? (
                                <button style={{ ...primaryBtnStyle, margin: '0 auto' }} onClick={handleCopyLink}>
                                    {copied ? 'Link Copied!' : 'Copy Referral Link'}
                                </button>
                            ) : (
                                <button
                                    style={{ ...primaryBtnStyle, margin: '0 auto' }}
                                    onClick={handleBecomePartner}
                                    disabled={isSubmitting || isSubmitted || applicationStatus === 'pending'}
                                >
                                    {isSubmitting ? (
                                        <>Processing... <Loader2 size={20} className="animate-spin" /></>
                                    ) : (applicationStatus === 'pending' || isSubmitted) ? (
                                        <>Application Pending <CheckCircle2 size={20} /></>
                                    ) : (
                                        'Join the Affiliate Program'
                                    )}
                                </button>
                            )}
                            {error && <p style={{ color: '#ef4444', marginTop: '16px', fontSize: '14px' }}>{error}</p>}
                            <div style={{ marginTop: '24px' }}>
                                <Link to="/terms#affiliate-terms" style={{ color: '#94a3b8', fontSize: '14px', textDecoration: 'none', borderBottom: '1px solid rgba(148, 163, 184, 0.3)', transition: 'all 0.2s ease' }} onMouseEnter={e => e.currentTarget.style.color = '#ffffff'} onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}>
                                    Read Program Terms & Conditions
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />

            {/* Stats Modal */}
            {showStatsModal && (
                <div style={modalOverlayStyle} onClick={() => setShowStatsModal(false)}>
                    <div style={modalContentStyle} onClick={e => e.stopPropagation()}>
                        <div style={modalHeaderStyle}>
                            <h2 style={{ fontSize: '24px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px', color: 'white', fontFamily: "'Outfit', sans-serif" }}>
                                <BarChart3 color={brandGreen} /> Performance Stats
                            </h2>
                            <button style={closeBtnStyle} onClick={() => setShowStatsModal(false)}>
                                <X size={24} />
                            </button>
                        </div>

                        {isFetchingStats ? (
                            <div style={{ padding: '60px', textAlign: 'center' }}>
                                <Loader2 size={40} className="animate-spin" color={brandGreen} />
                                <p style={{ marginTop: '16px', color: '#94a3b8' }}>Loading your data...</p>
                            </div>
                        ) : (
                            <div style={modalBodyStyle}>
                                <div style={statsGridModalStyle}>
                                    <StatsItem
                                        icon={<MousePointer2 size={24} color={brandGreen} />}
                                        label="Total Clicks"
                                        value={stats.total_clicks}
                                    />
                                    <StatsItem
                                        icon={<Users2 size={24} color={brandCyan} />}
                                        label="Referrals"
                                        value={stats.total_signups}
                                    />
                                    <StatsItem
                                        icon={<TrendingUp size={24} color={brandLightGreen} />}
                                        label="Conv. Rate"
                                        value={`${stats.total_clicks > 0 ? ((stats.total_signups / stats.total_clicks) * 100).toFixed(1) : 0}%`}
                                    />
                                    <StatsItem
                                        icon={<Wallet size={24} color={brandGreen} />}
                                        label="Earnings"
                                        value={`$${Number(stats.total_earnings).toFixed(2)}`}
                                    />
                                </div>

                                <div style={{ ...payoutCardStyle, background: 'rgba(0, 201, 114, 0.1)', border: `1px solid rgba(0, 201, 114, 0.2)` }}>
                                    <div>
                                        <div style={{ color: '#94a3b8', fontSize: '14px' }}>Available for Payout</div>
                                        <div style={{ fontSize: '32px', fontWeight: '900', color: 'white', fontFamily: "'Outfit', sans-serif" }}>${Number(stats.pending_payout).toFixed(2)}</div>
                                    </div>
                                    <button
                                        style={{ ...primaryBtnStyle, padding: '12px 24px', fontSize: '14px', opacity: stats.pending_payout < 50 ? 0.5 : 1 }}
                                        onClick={() => alert('Minimum payout threshold is $50.00')}
                                        disabled={stats.pending_payout < 50}
                                    >
                                        Request Payout
                                    </button>
                                </div>

                                <p style={{ color: '#64748b', fontSize: '12px', textAlign: 'center', marginTop: '24px' }}>
                                    Stats are updated in real-time. Minimum payout threshold is $50.00.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <style>
                {`
                    @keyframes float {
                        0% { transform: translateY(0px); }
                        50% { transform: translateY(-20px); }
                        100% { transform: translateY(0px); }
                    }
                    .floating {
                        animation: float 4s ease-in-out infinite;
                    }
                    .animate-spin {
                        animation: spin 1s linear infinite;
                    }
                    @keyframes spin {
                        from { transform: rotate(0deg); }
                        to { transform: rotate(360deg); }
                    }
                `}
            </style>
        </div>
    );
};

// Components
const StatsItem = ({ icon, label, value }) => (
    <div style={modalStatsCardStyle}>
        <div style={modalStatsIconStyle}>{icon}</div>
        <div>
            <div style={{ color: '#94a3b8', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
            <div style={{ color: 'white', fontSize: '20px', fontWeight: '800', fontFamily: "'Outfit', sans-serif" }}>{value}</div>
        </div>
    </div>
);

const AssetItem = ({ icon, title, desc }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255, 255, 255, 0.03)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <div style={{ color: brandGreen }}>{icon}</div>
        <div>
            <div style={{ fontSize: '14px', fontWeight: '700', color: 'white' }}>{title}</div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>{desc}</div>
        </div>
    </div>
);

const BenefitCard = ({ icon, title, description }) => (
    <div style={stepCardStyle}>
        <div style={stepIconStyle}>{icon}</div>
        <h3 style={stepTitleStyle}>{title}</h3>
        <p style={stepDescStyle}>{description}</p>
    </div>
);

const StatCard = ({ number, label }) => (
    <div style={statCardStyle}>
        <div style={{ fontSize: '36px', fontWeight: '900', color: brandGreen, marginBottom: '8px', fontFamily: "'Outfit', sans-serif" }}>{number}</div>
        <div style={{ fontSize: '14px', color: '#94a3b8', fontWeight: '600', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{label}</div>
    </div>
);

const StepCard = ({ icon, title, description }) => (
    <div style={stepCardStyle}>
        <div style={stepIconStyle}>{icon}</div>
        <h3 style={stepTitleStyle}>{title}</h3>
        <p style={stepDescStyle}>{description}</p>
    </div>
);

const BenefitItem = ({ text }) => (
    <div style={benefitItemStyle}>
        <CheckCircle2 size={20} color={brandGreen} />
        <span style={{ fontSize: '16px', color: '#cbd5e1' }}>{text}</span>
    </div>
);

const FAQItem = ({ question, answer }) => (
    <div style={faqItemStyle}>
        <h4 style={faqQuestionStyle}>{question}</h4>
        <p style={faqAnswerStyle}>{answer}</p>
    </div>
);

const TierCard = ({ tier, commission, requirement, perks, highlighted }) => (
    <div style={{
        ...stepCardStyle,
        border: highlighted ? `1px solid ${brandGreen}` : '1px solid rgba(255, 255, 255, 0.05)',
        background: highlighted ? 'rgba(0, 201, 114, 0.05)' : 'rgba(30, 41, 59, 0.3)',
        position: 'relative',
        transform: highlighted ? 'scale(1.05)' : 'scale(1)',
        zIndex: highlighted ? 1 : 0
    }}>
        {highlighted && (
            <div style={{
                position: 'absolute',
                top: '-12px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: brandGradient,
                padding: '4px 16px',
                borderRadius: '100px',
                fontSize: '12px',
                fontWeight: '800',
                color: 'white'
            }}>MOST POPULAR</div>
        )}
        <h3 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px', fontFamily: "'Outfit', sans-serif" }}>{tier}</h3>
        <div style={{ fontSize: '48px', fontWeight: '900', color: highlighted ? brandGreen : 'white', marginBottom: '8px', fontFamily: "'Outfit', sans-serif" }}>{commission}</div>
        <div style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '24px' }}>{requirement}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', textAlign: 'left' }}>
            {perks.map((perk, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#cbd5e1' }}>
                    <CheckCircle2 size={16} color={brandGreen} /> {perk}
                </div>
            ))}
        </div>
    </div>
);

// Styles
const heroSectionStyle = {
    padding: '200px 0 120px',
    position: 'relative',
    overflow: 'hidden',
    background: 'radial-gradient(circle at top center, rgba(0, 201, 114, 0.12) 0%, rgba(5, 5, 41, 0) 70%)',
};



const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    position: 'relative',
    zIndex: 2
};

const badgeStyle = {
    background: 'rgba(0, 201, 114, 0.1)',
    padding: '8px 20px',
    borderRadius: '100px',
    fontSize: '12px',
    fontWeight: '800',
    color: brandGreen,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    border: `1px solid rgba(0, 201, 114, 0.3)`,
    marginBottom: '32px',
    letterSpacing: '0.1em',
    textTransform: 'uppercase'
};

const heroTitleStyle = {
    fontSize: '64px',
    fontWeight: '900',
    marginBottom: '24px',
    letterSpacing: '-0.02em',
    lineHeight: '1.1',
    fontFamily: "'Outfit', sans-serif"
};

const gradientTextStyle = {
    background: brandGradient,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    display: 'inline-block'
};

const heroSubtitleStyle = {
    fontSize: '20px',
    color: '#94a3b8',
    maxWidth: '700px',
    margin: '0 auto 48px',
    lineHeight: '1.6',
    fontWeight: '300'
};

const ctaGroupStyle = {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap'
};

const primaryBtnStyle = {
    background: brandGradient,
    color: 'white',
    padding: '18px 42px',
    borderRadius: '50px',
    border: 'none',
    fontSize: '18px',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 8px 30px rgba(0, 201, 114, 0.3)',
    fontFamily: "'Outfit', sans-serif",
    textTransform: 'uppercase',
    letterSpacing: '1px'
};

const secondaryBtnStyle = {
    background: 'transparent',
    color: '#fff',
    padding: '18px 42px',
    borderRadius: '50px',
    border: `2px solid ${brandPurple}`,
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontFamily: "'Outfit', sans-serif",
    textTransform: 'uppercase',
    letterSpacing: '1px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
};

const statsSectionStyle = {
    padding: '40px 0'
};

const statsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '24px',
    background: 'rgba(30, 41, 59, 0.5)',
    padding: '40px',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)'
};

const statCardStyle = {
    textAlign: 'center'
};

const statNumberStyle = {
    fontSize: '32px',
    fontWeight: '800',
    color: 'white',
    marginBottom: '8px'
};

const statLabelStyle = {
    fontSize: '14px',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
};

const sectionStyle = {
    padding: '120px 0'
};

const sectionTitleStyle = {
    fontSize: '36px',
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: '60px'
};

const stepGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px'
};

const stepCardStyle = {
    background: 'rgba(30, 41, 59, 0.3)',
    padding: '32px',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    transition: 'transform 0.3s ease'
};

const stepIconStyle = {
    marginBottom: '20px'
};

const stepTitleStyle = {
    fontSize: '20px',
    fontWeight: '700',
    marginBottom: '12px'
};

const stepDescStyle = {
    fontSize: '15px',
    color: '#94a3b8',
    lineHeight: '1.6'
};

const benefitsWrapperStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '60px',
    alignItems: 'center'
};

const benefitsContentStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
};

const benefitItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
};

const benefitsImagePlaceholderStyle = {
    height: '400px',
    background: `radial-gradient(circle at center, rgba(0, 201, 114, 0.15) 0%, transparent 70%)`,
    borderRadius: '32px',
    position: 'relative',
    border: '1px dashed rgba(255, 255, 255, 0.1)'
};

const floatingIconContainerStyle = {
    position: 'absolute',
    width: '100%',
    height: '100%',
    animation: 'float 6s ease-in-out infinite'
};

const faqGridStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '40px'
};

const faqItemStyle = {
    background: 'rgba(30, 41, 59, 0.2)',
    padding: '24px',
    borderRadius: '16px'
};

const faqQuestionStyle = {
    fontSize: '18px',
    fontWeight: '700',
    marginBottom: '12px'
};

const faqAnswerStyle = {
    fontSize: '15px',
    color: '#94a3b8',
    lineHeight: '1.6'
};

const finalCtaSectionStyle = {
    padding: '100px 0 140px'
};

const finalCtaCardStyle = {
    textAlign: 'center',
    background: 'linear-gradient(135deg, rgba(0, 201, 114, 0.1) 0%, rgba(21, 167, 224, 0.1) 100%)',
    padding: '80px 40px',
    borderRadius: '32px',
    border: '1px solid rgba(0, 201, 114, 0.2)',
    position: 'relative',
    overflow: 'hidden'
};

const dashboardCardStyle = {
    background: 'rgba(30, 41, 59, 0.5)',
    padding: '40px',
    borderRadius: '24px',
    border: '1px solid rgba(0, 201, 114, 0.3)',
    backdropFilter: 'blur(10px)',
    maxWidth: '600px',
    margin: '0 auto',
    textAlign: 'center'
};

const linkContainerStyle = {
    marginTop: '20px',
    textAlign: 'left'
};

const linkLabelStyle = {
    fontSize: '14px',
    color: '#94a3b8',
    marginBottom: '8px',
    fontWeight: '600'
};

const linkBoxStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'rgba(15, 23, 42, 0.5)',
    padding: '12px 20px',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    gap: '12px'
};

const copyBtnStyle = {
    background: 'transparent',
    border: 'none',
    color: brandGreen,
    cursor: 'pointer',
    padding: '8px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
    ':hover': {
        background: 'rgba(0, 201, 114, 0.1)'
    }
};

const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px'
};

const modalContentStyle = {
    backgroundColor: '#0f172a',
    borderRadius: '24px',
    width: '100%',
    maxWidth: '600px',
    maxHeight: '90vh',
    overflowY: 'auto',
    position: 'relative',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
};

const modalHeaderStyle = {
    padding: '30px 30px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
};

const closeBtnStyle = {
    background: 'transparent',
    border: 'none',
    color: '#94a3b8',
    cursor: 'pointer',
    padding: '5px',
    display: 'flex',
    transition: 'color 0.2s ease'
};

const modalBodyStyle = {
    padding: '30px'
};

const statsGridModalStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '20px',
    marginBottom: '30px'
};

const modalStatsCardStyle = {
    background: 'rgba(30, 41, 59, 0.4)',
    padding: '20px',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
};

const modalStatsIconStyle = {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    background: 'rgba(0, 201, 114, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
};

const payoutCardStyle = {
    padding: '30px',
    borderRadius: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '20px'
};

export default AffiliatePage;
