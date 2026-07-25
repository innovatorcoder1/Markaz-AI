import React from 'react';

const ServiceCard = ({ title, description, onClick }) => {
    return (
        <div style={cardStyle} className="service-card-anim" onClick={onClick}>
            <h3 style={titleStyle}>{title}</h3>
            <p style={descStyle}>{description}</p>

            <style>
                {`
                .service-card-anim {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
                }
                .service-card-anim:hover {
                    transform: translateY(-8px) scale(1.02);
                    box-shadow: 0 12px 24px rgba(0,0,0,0.15) !important;
                    border-color: var(--primary-accent) !important;
                }
                .service-card-anim h3 {
                    transition: color 0.3s ease;
                }
                .service-card-anim:hover h3 {
                    color: var(--primary-accent);
                }
                `}
            </style>
        </div>
    );
};

const cardStyle = {
    backgroundColor: 'var(--bg-card)',
    backdropFilter: 'blur(12px)',
    border: '1px solid var(--border-color)',
    borderRadius: '12px',
    padding: '24px',
    width: '100%',
    textAlign: 'center',
    boxShadow: '0 4px 12px var(--shadow-color)',
    height: '100px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    transition: 'transform 0.2s, box-shadow 0.2s',
    cursor: 'pointer',
    color: 'var(--text-primary)',
};

const titleStyle = {
    fontSize: '18px',
    marginBottom: '5px',
    fontWeight: '700',
    color: 'var(--text-primary)',
};

const descStyle = {
    fontSize: '14px',
    color: 'var(--text-secondary)',
};

export default ServiceCard;
