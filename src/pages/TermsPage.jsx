import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ParticlesBackground from '../components/ParticlesBackground';
import SEO from '../components/SEO';

const TermsPage = () => {
    return (
        <div style={pageWrapperStyle}>
            <SEO title="Terms & Conditions" />
            <ParticlesBackground />
            <Header />

            <main style={mainContentStyle}>
                <div style={containerStyle}>
                    <h1 style={titleStyle}>Terms & Conditions</h1>
                    <p style={lastUpdatedStyle}>Last Updated: February 12, 2026</p>

                    <section style={sectionStyle}>
                        <h2 style={subtitleStyle}>1. Acceptance of Terms</h2>
                        <p style={textStyle}>
                            By accessing or using the Markaz AI platform (the "Service"), you agree to be bound by these Terms & Conditions. If you do not agree to these terms, please do not use our Service.
                        </p>
                    </section>

                    <section style={sectionStyle}>
                        <h2 style={subtitleStyle}>2. Description of Service</h2>
                        <p style={textStyle}>
                            Markaz AI provides users with access to a variety of artificial intelligence tools, including but not limited to AI chat, image generation, video generation, and document analysis. The Service is provided "as is" and is subject to change at any time.
                        </p>
                    </section>

                    <section style={sectionStyle}>
                        <h2 style={subtitleStyle}>3. User Accounts</h2>
                        <p style={textStyle}>
                            To access certain features of the Service, you must create an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must provide accurate and complete information during registration.
                        </p>
                    </section>

                    <section style={sectionStyle}>
                        <h2 style={subtitleStyle}>4. Subscription and Payments</h2>
                        <p style={textStyle}>
                            Some features of the Service require a paid subscription. All fees are non-refundable unless otherwise required by law. We reserve the right to change our pricing at any time, with notice provided to active subscribers.
                        </p>
                    </section>

                    <section style={sectionStyle}>
                        <h2 style={subtitleStyle}>5. Acceptable Use</h2>
                        <p style={textStyle}>
                            You agree not to use the Service for any unlawful or prohibited purposes. This includes, but is not limited to:
                        </p>
                        <ul style={listStyle}>
                            <li>Generating content that is discriminatory, hateful, or violent.</li>
                            <li>Attempting to interfere with the security or integrity of the Service.</li>
                            <li>Using automated systems (bots) to access the Service without authorization.</li>
                            <li>Infringing upon any third-party intellectual property rights.</li>
                        </ul>
                    </section>

                    <section style={sectionStyle}>
                        <h2 style={subtitleStyle}>6. Intellectual Property</h2>
                        <p style={textStyle}>
                            All content and technology related to the Service, excluding user-generated inputs and outputs, are the property of Markaz AI or its licensors and are protected by intellectual property laws.
                        </p>
                    </section>

                    <section style={sectionStyle}>
                        <h2 style={subtitleStyle}>7. Limitation of Liability</h2>
                        <p style={textStyle}>
                            To the maximum extent permitted by law, Markaz AI shall not be liable for any indirect, incidental, or consequential damages resulting from your use of the Service or any content generated through the Service.
                        </p>
                    </section>

                    <section style={sectionStyle}>
                        <h2 style={subtitleStyle}>8. Changes to Terms</h2>
                        <p style={textStyle}>
                            We may update these Terms & Conditions from time to time. Your continued use of the Service after any changes signifies your acceptance of the revised terms.
                        </p>
                    </section>

                    <section style={sectionStyle} id="affiliate-terms">
                        <h2 style={subtitleStyle}>9. Affiliate Program Terms</h2>
                        <p style={textStyle}>
                            By participating in the Markaz AI Affiliate Program, you agree to these additional terms:
                        </p>
                        <ul style={listStyle}>
                            <li><strong>Enrollment:</strong> We reserve the right to approve or reject any application for any reason.</li>
                            <li><strong>Commissions:</strong> Commissions are earned on qualifying sales referred through your unique link. Rates are subject to our tiered structure: 20% (Starter), 30% (Pro), and 40% (Elite).</li>
                            <li><strong>Cookie Duration:</strong> We offer a 15-day cookie window. Qualifying sign-ups must occur within 15 days of the initial referral click.</li>
                            <li><strong>Payouts:</strong> Minimum payout threshold is $50. Payments are made monthly via PayPal or Bank Transfer.</li>
                            <li><strong>Restrictions:</strong> Self-referrals, misleading advertising, and bidding on Markaz AI brand keywords are strictly prohibited.</li>
                        </ul>
                    </section>

                    <section style={sectionStyle}>
                        <h2 style={subtitleStyle}>10. Contact Us</h2>
                        <p style={textStyle}>
                            If you have any questions about these Terms & Conditions, please contact us at info@arteanalytics.com.
                        </p>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
};

const pageWrapperStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#000000', // Pure black background
    color: 'white',
    fontFamily: 'Inter, sans-serif',
    position: 'relative',
    overflowX: 'hidden'
};

const mainContentStyle = {
    flex: 1,
    padding: '120px 20px 80px',
    position: 'relative',
    zIndex: 10,
    backgroundColor: '#000000' // Ensure main is also black
};

const containerStyle = {
    maxWidth: '800px',
    margin: '0 auto',
    backgroundColor: 'rgba(0, 0, 0, 0.8)', // Deep black for container
    padding: '60px',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
};

const titleStyle = {
    fontSize: '42px',
    fontWeight: '800',
    marginBottom: '10px',
    background: 'linear-gradient(135deg, #00c972 0%, #15a7e0 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
};

const lastUpdatedStyle = {
    color: '#94a3b8',
    fontSize: '14px',
    marginBottom: '40px'
};

const sectionStyle = {
    marginBottom: '40px'
};

const subtitleStyle = {
    fontSize: '24px',
    fontWeight: '700',
    color: 'white',
    marginBottom: '16px'
};

const textStyle = {
    fontSize: '16px',
    lineHeight: '1.8',
    color: '#cbd5e1'
};

const listStyle = {
    marginLeft: '20px',
    color: '#cbd5e1',
    lineHeight: '1.8',
    fontSize: '16px'
};

export default TermsPage;
