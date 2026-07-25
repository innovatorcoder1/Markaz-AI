import { Coins, Menu, X, Gift, RotateCw } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/arte analytics logo.png';
import SettingsMenu from './SettingsMenu';

const Header = () => {
  const navigate = useNavigate();
  const { user, credits, logout, checkCredits } = useAuth();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefreshCredits = async () => {
    setIsRefreshing(true);
    await checkCredits();
    setTimeout(() => setIsRefreshing(false), 1000);
  };
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Debug log to see state updates
  console.log('🔄 Header render - Credits:', credits, '| Plan:', user?.plan);


  return (
    <header style={headerStyle}>
      <div style={containerStyle}>
        <div style={logoSectionStyle} onClick={() => navigate('/home')} className="cursor-pointer">
          <img src={logo} alt="Markaz AI Logo" style={logoImageStyle} className="animated-logo" />
          <span style={brandNameStyle} className="animated-text">Markaz AI</span>
        </div>

        {/* Navigation Links */}
        <div style={navLinksStyle} className="nav-links-desktop">
          <button style={linkBtnStyle} onClick={() => navigate('/home')}>Home</button>
          <button style={linkBtnStyle} onClick={() => navigate('/features')}>Features</button>
          <button style={linkBtnStyle} onClick={() => navigate('/community')}>Community</button>
          <button style={linkBtnStyle} onClick={() => navigate('/blog')}>Blog</button>
          <button style={linkBtnStyle} onClick={() => navigate('/pricing')}>Pricing</button>
          <button style={affiliateLinkStyle} onClick={() => navigate('/affiliate')} className="affiliate-badge">
            <Gift size={16} />
            <span>Join & Earn</span>
          </button>
        </div>

        <div style={buttonGroupStyle} className="desktop-buttons">
          {user ? (
            <>
              <div
                className="credit-badge"
                onClick={() => {
                  console.log('Badge clicked! Current Credits:', credits, 'User:', !!user);
                  checkCredits();
                }}
                style={{ ...creditBadgeStyle, cursor: 'pointer' }}
              >
                <Coins size={15} color="var(--primary-accent)" />
                <span style={{ fontSize: '14px', fontWeight: '800' }}>
                  Credits: {credits !== null ? credits : 'Loading...'}
                </span>
                <button
                  onClick={handleRefreshCredits}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '2px',
                    marginLeft: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    color: 'var(--primary-accent)',
                    transition: 'transform 0.3s ease'
                  }}
                  className={isRefreshing ? 'spinning' : 'hover-scale'}
                  title="Refresh Credits"
                >
                  <RotateCw size={14} />
                </button>
              </div>
            </>
          ) : (
            <>
              <button
                style={navBtnStyle}
                className="primary-btn"
                onClick={() => navigate('/login')}
              >
                Login
              </button>
              <button
                style={navBtnStyle}
                className="primary-btn"
                onClick={() => navigate('/signup')}
              >
                Register
              </button>
            </>
          )}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <SettingsMenu />
          </div>
        </div>

        {/* Mobile Toggle & ThemeToggle */}
        <div className="mobile-toggle-wrapper" style={{ display: 'none', alignItems: 'center', gap: '8px' }}>
          <div className="mobile-only-toggle" style={{ display: 'none' }}>
            <SettingsMenu />
          </div>
          <button
            style={mobileToggleStyle}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="mobile-toggle"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div style={mobileMenuOverlayStyle} className="fade-in">
            <div style={mobileMenuContentStyle}>
              <button style={mobileLinkStyle} onClick={() => { navigate('/home'); setIsMobileMenuOpen(false); }}>Home</button>
              <button style={mobileLinkStyle} onClick={() => { navigate('/features'); setIsMobileMenuOpen(false); }}>Features</button>
              <button style={mobileLinkStyle} onClick={() => { navigate('/community'); setIsMobileMenuOpen(false); }}>Community</button>
              <button style={mobileLinkStyle} onClick={() => { navigate('/blog'); setIsMobileMenuOpen(false); }}>Blog</button>
              <button style={mobileLinkStyle} onClick={() => { navigate('/pricing'); setIsMobileMenuOpen(false); }}>Pricing</button>
              <button style={{ ...mobileLinkStyle, color: '#00c972', fontWeight: '800' }} onClick={() => { navigate('/affiliate'); setIsMobileMenuOpen(false); }}>
                <Gift size={20} style={{ marginRight: '8px' }} /> Join & Earn
              </button>

              <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.1)', width: '100%', margin: '10px 0' }} />

              {user ? (
                <>
                  <div style={mobileCreditBadgeStyle}>
                    <Coins size={18} color="var(--primary-accent)" />
                    <span style={{ fontWeight: '800' }}>Credits: {credits !== null ? credits : '...'}</span>
                  </div>
                </>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', width: '100%' }}>
                  <button style={mobilePrimaryBtnStyle} onClick={() => { navigate('/login'); setIsMobileMenuOpen(false); }}>Login</button>
                  <button style={{ ...mobilePrimaryBtnStyle, background: 'transparent', border: '1px solid #00c972' }} onClick={() => { navigate('/signup'); setIsMobileMenuOpen(false); }}>Register</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <style>
        {`
        .cursor-pointer { cursor: pointer; transition: opacity 0.2s; }
        .cursor-pointer:hover { opacity: 0.8; }
        
        @keyframes pulse {
            0% { transform: scale(1); filter: brightness(100%); }
            50% { transform: scale(1.05); filter: brightness(120%); }
            100% { transform: scale(1); filter: brightness(100%); }
        }
        
        @keyframes shimmer {
            0% { background-position: -200% center; }
            100% { background-position: 200% center; }
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .fade-in {
            animation: fadeIn 0.3s ease-out;
        }
        
        .animated-logo {
            animation: pulse 3s infinite ease-in-out;
        }

        .affiliate-badge {
            position: relative;
            overflow: hidden;
            animation: shimmer-gold 3s infinite linear;
        }

        @keyframes shimmer-gold {
            0% { box-shadow: 0 0 5px rgba(0, 201, 114, 0.2); }
            50% { box-shadow: 0 0 15px rgba(0, 201, 114, 0.5); }
            100% { box-shadow: 0 0 5px rgba(0, 201, 114, 0.2); }
        }

        .animated-text {
            background: linear-gradient(
                135deg, 
                #00c972 0%, 
                #00ea87 50%, 
                #15a7e0 100%
            );
            background-size: 200% auto;
            color: transparent;
            -webkit-background-clip: text;
            background-clip: text;
            animation: shimmer 3s linear infinite;
            filter: drop-shadow(0 0 10px rgba(0, 201, 114, 0.3));
        }

        @media (max-width: 768px) {
            .desktop-buttons, .nav-links-desktop {
                display: none !important;
            }
            .mobile-toggle-wrapper {
                display: flex !important;
            }
            .mobile-toggle, .mobile-only-toggle {
                display: block !important;
            }
        }

        @media (min-width: 769px) {
            .mobile-toggle {
                display: none !important;
            }
        }

        @media (max-width: 600px) {
            header > div {
                padding: 0 15px !important;
            }
            .animated-text {
                font-size: 18px !important;
            }
            .animated-logo {
                width: 45px !important;
                height: 45px !important;
            }
        }

        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }

        .spinning {
            animation: spin 1s linear infinite;
        }

        .hover-scale {
            transition: transform 0.2s ease;
        }

        .hover-scale:hover {
            transform: scale(1.2);
        }
                `}
      </style>
    </header>
  );
};


const headerStyle = {
  backgroundColor: 'rgba(15, 23, 42, 0.4)', // Semi-transparent dark blue
  backdropFilter: 'blur(10px)',
  WebkitBackdropFilter: 'blur(10px)',
  padding: '8px 0',
  width: '100%',
  position: 'relative',
  zIndex: 10,
  borderBottom: '1px solid var(--border-color)',
};

const containerStyle = {
  width: '100%',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '0 20px 0 20px',
  margin: '0',
};

const logoSectionStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1px',
};

const logoImageStyle = {
  width: '55px',
  height: '55px',
  objectFit: 'contain',
  // className 'animated-logo' handles animation
};

const brandNameStyle = {
  fontSize: '24px',
  fontWeight: '900',
  letterSpacing: '-0.5px',
  lineHeight: '1.2',
};

const buttonGroupStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  marginRight: '0',
};

const creditBadgeStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  backgroundColor: 'rgba(0, 201, 114, 0.15)',
  padding: '6px 14px',
  borderRadius: '12px',
  border: '1px solid var(--primary-accent)',
  color: 'var(--primary-accent)',
  fontSize: '14px',
  fontWeight: '700',
  boxShadow: '0 0 15px rgba(0, 201, 114, 0.1)',
  transition: 'all 0.3s ease',
  cursor: 'default',
  letterSpacing: '0.2px'
};

const navBtnStyle = {
  backgroundColor: 'transparent',
  color: 'var(--white)',
  border: '1px solid var(--primary-accent)',
  padding: '8px 20px',
  fontSize: '14px',
  borderRadius: '4px',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
};

const navLinksStyle = {
  display: 'flex',
  gap: '20px',
  alignItems: 'center',
};

const affiliateLinkStyle = {
  background: 'rgba(0, 201, 114, 0.1)',
  border: '1px solid rgba(0, 201, 114, 0.3)',
  color: '#00c972',
  fontSize: '13px',
  fontWeight: '800',
  cursor: 'pointer',
  padding: '6px 14px',
  borderRadius: '100px',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  marginLeft: '10px',
  transition: 'all 0.3s ease',
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
};

const linkBtnStyle = {
  background: 'transparent',
  border: 'none',
  color: 'var(--text-primary)',
  fontSize: '15px',
  fontWeight: '500',
  cursor: 'pointer',
  padding: '8px 12px',
  transition: 'color 0.2s',
};

const mobileToggleStyle = {
  background: 'transparent',
  border: 'none',
  color: 'var(--text-primary)',
  cursor: 'pointer',
  display: 'none', // Overridden by media query
  padding: '8px',
  zIndex: 10000,
  position: 'relative', // Ensure z-index works
};

const mobileMenuOverlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100vh',
  backgroundColor: 'var(--bg-main)',
  zIndex: 9999,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  backdropFilter: 'blur(10px)',
};

const mobileMenuContentStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '20px',
  width: '80%',
};

const mobileLinkStyle = {
  background: 'transparent',
  border: 'none',
  color: 'var(--text-primary)',
  fontSize: '24px',
  fontWeight: '700',
  cursor: 'pointer',
  padding: '10px',
  width: '100%',
  textAlign: 'center',
};

const mobileCreditBadgeStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '12px',
  backgroundColor: 'rgba(0, 201, 114, 0.1)',
  padding: '15px 25px',
  borderRadius: '16px',
  border: '1px solid var(--primary-accent)',
  color: 'var(--primary-accent)',
  fontSize: '18px',
  fontWeight: '800',
  width: '100%',
};

const mobilePrimaryBtnStyle = {
  backgroundColor: 'var(--primary-accent)',
  color: 'white',
  padding: '15px 30px',
  fontSize: '18px',
  fontWeight: '700',
  borderRadius: '12px',
  width: '100%',
  textAlign: 'center',
  boxShadow: '0 10px 20px rgba(0, 201, 114, 0.2)',
};

export default Header;
