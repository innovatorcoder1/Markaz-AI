import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, CreditCard, Check, Shield, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const PaymentModal = ({ plan, price, onClose, onConfirm }) => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    const handlePayment = (e) => {
        e.preventDefault();
        onConfirm();
    };

    const handleClose = () => {
        onClose(); // Just close the modal, don't navigate
    };

    return (
        <div style={overlayStyle}>
            <div style={modalContainerStyle}>

                {/* Close Button */}
                <button onClick={handleClose} style={closeButtonStyle}>
                    <X size={24} color="#94a3b8" />
                </button>

                <div style={contentGridStyle}>

                    {/* Review Card */}
                    <div style={reviewCardStyle}>
                        <h3 style={sectionTitleStyle}>Plan Summary</h3>
                        <div style={planSummaryHeaderStyle}>
                            <div style={{ ...planNameStyle, color: plan === 'Ultimate' ? '#f59e0b' : '#00c972' }}>{plan} Plan</div>
                            <div style={planPriceStyle}>{price}<span style={{ fontSize: '14px', color: '#94a3b8' }}>/mo</span></div>
                        </div>

                        <div style={dividerStyle} />

                        <div style={featuresListStyle}>
                            <div style={featureRowStyle}><Check size={16} color="#00c972" /> <span>Access to Flagship AI Models</span></div>
                            <div style={featureRowStyle}><Check size={16} color="#00c972" /> <span>High-Speed Generation Credits</span></div>
                            <div style={featureRowStyle}><Check size={16} color="#00c972" /> <span>Advanced Document Analysis</span></div>
                            <div style={featureRowStyle}><Check size={16} color="#00c972" /> <span>Professional Video Creation</span></div>
                            <div style={featureRowStyle}><Check size={16} color="#00c972" /> <span>Priority Support</span></div>
                        </div>

                        <div style={totalRowStyle}>
                            <span>Total due today</span>
                            <span style={{ color: '#00c972' }}>{price}.00</span>
                        </div>
                    </div>

                    {/* Payment Card */}
                    <div style={paymentCardStyle}>
                        <h3 style={sectionTitleStyle}>Payment Details</h3>
                        <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '20px' }}>Secure SSL Encryption</p>

                        <form onSubmit={handlePayment} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>

                            <div style={inputGroupStyle}>
                                <label style={labelStyle}>Cardholder Name</label>
                                <input type="text" placeholder="John Doe" style={inputStyle} required />
                            </div>

                            <div style={inputGroupStyle}>
                                <label style={labelStyle}>Card Number</label>
                                <div style={inputWrapperStyle}>
                                    <CreditCard size={18} color="#64748b" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                                    <input type="text" placeholder="0000 0000 0000 0000" style={{ ...inputStyle, paddingLeft: '40px' }} required />
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '15px' }}>
                                <div style={inputGroupStyle}>
                                    <label style={labelStyle}>Expiry</label>
                                    <input type="text" placeholder="MM/YY" style={inputStyle} required />
                                </div>
                                <div style={inputGroupStyle}>
                                    <label style={labelStyle}>CVC</label>
                                    <input type="text" placeholder="123" style={inputStyle} required />
                                </div>
                            </div>

                            <button type="submit" style={{ ...payButtonStyle, background: plan === 'Ultimate' ? 'linear-gradient(to right, #f59e0b, #ef4444)' : 'linear-gradient(to right, #00c972, #00ea87)' }} disabled={isLoading}>
                                {isLoading ? 'Processing...' : `Pay ${price}.00`}
                            </button>

                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginTop: '10px' }}>
                                <Lock size={12} color="#64748b" />
                                <span style={{ fontSize: '11px', color: '#64748b' }}>Payments are secure and encrypted</span>
                            </div>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
};

// Styles
const overlayStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    backdropFilter: 'blur(8px)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 1000,
    padding: '20px'
};

const modalContainerStyle = {
    position: 'relative',
    width: '100%', maxWidth: '900px',
    backgroundColor: '#0f172a',
    borderRadius: '24px',
    border: '1px solid rgba(255,255,255,0.1)',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    padding: '40px',
    overflow: 'hidden'
};

const closeButtonStyle = {
    position: 'absolute', top: '20px', right: '20px',
    background: 'transparent', border: 'none', cursor: 'pointer',
    padding: '8px', borderRadius: '50%',
    transition: 'background 0.2s',
    ':hover': { background: 'rgba(255,255,255,0.1)' }
};

const contentGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '40px'
};

const reviewCardStyle = {
    padding: '30px',
    background: 'linear-gradient(145deg, #1e293b, #0f172a)',
    borderRadius: '16px',
    border: '1px solid rgba(255,255,255,0.05)'
};

const paymentCardStyle = {
    padding: '10px' // Less padding visual, contained in grid
};

const sectionTitleStyle = {
    fontSize: '20px', fontWeight: '700', color: 'white', marginBottom: '8px'
};

const planSummaryHeaderStyle = {
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '20px'
};

const planNameStyle = {
    fontSize: '24px', fontWeight: 'bold', background: 'linear-gradient(to right, #00c972, #00ea87)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
};

const planPriceStyle = {
    fontSize: '32px', fontWeight: '800', color: 'white'
};

const dividerStyle = {
    height: '1px', background: 'rgba(255,255,255,0.1)', margin: '20px 0'
};

const featuresListStyle = {
    display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px'
};

const featureRowStyle = {
    display: 'flex', alignItems: 'center', gap: '10px', color: '#e2e8f0', fontSize: '14px'
};

const totalRowStyle = {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    fontSize: '18px', fontWeight: 'bold', color: 'white',
    paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)'
};

const inputGroupStyle = {
    display: 'flex', flexDirection: 'column', gap: '8px', flex: 1
};

const labelStyle = {
    color: '#94a3b8', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase'
};

const inputStyle = {
    width: '100%', padding: '12px', borderRadius: '8px',
    background: '#1e293b', border: '1px solid #334155',
    color: 'white', fontSize: '14px', outline: 'none'
};

const inputWrapperStyle = {
    position: 'relative', width: '100%'
};

const payButtonStyle = {
    marginTop: '10px', width: '100%', padding: '14px',
    background: 'linear-gradient(to right, #00c972, #00ea87)',
    border: 'none', borderRadius: '10px',
    color: '#0f172a', fontWeight: 'bold', fontSize: '16px',
    cursor: 'pointer', transition: 'filter 0.2s',
    boxShadow: '0 4px 15px rgba(0, 201, 114, 0.3)'
};

export default PaymentModal;
