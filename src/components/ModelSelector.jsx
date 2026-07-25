import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight, ChevronDown, Check } from 'lucide-react';
import { AI_MODELS, getModelById } from '../constants/models';

const ModelSelector = ({ selectedModelId, onSelect, position = 'bottom', subMenuDirection = 'right' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeProvider, setActiveProvider] = useState(null);
    const containerRef = useRef(null);

    const selectedModel = getModelById(selectedModelId) || getModelById('gpt-5.2');

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
                setActiveProvider(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleOpen = () => {
        setIsOpen(!isOpen);
        if (isOpen) setActiveProvider(null);
    };

    const handleModelClick = (modelId) => {
        onSelect(modelId);
        setIsOpen(false);
        setActiveProvider(null);
    };

    const styles = {
        container: {
            position: 'relative',
            display: 'inline-block',
        },
        trigger: {
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(30, 41, 59, 0.5)',
            border: '1px solid rgba(255,255,255,0.1)',
            padding: '6px 12px',
            borderRadius: '20px',
            cursor: 'pointer',
            color: '#e2e8f0',
            fontSize: '13px',
            transition: 'all 0.2s',
            boxShadow: isOpen ? '0 0 0 2px rgba(0, 201, 114, 0.2)' : 'none',
        },
        dropdown: {
            position: 'absolute',
            [position === 'top' ? 'bottom' : 'top']: '100%',
            left: 0,
            marginTop: '8px',
            marginBottom: '8px',
            background: '#0f172a',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px',
            width: '240px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
            zIndex: 100,
            padding: '8px 0',
            display: isOpen ? 'block' : 'none',
        },
        item: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 16px',
            cursor: 'pointer',
            color: '#cbd5e1',
            fontSize: '13px',
            transition: 'background 0.2s',
            position: 'relative', // For sub-dropdown positioning
        },
        subDropdown: {
            position: 'absolute',
            top: 0,
            left: subMenuDirection === 'left' ? 'auto' : '100%',
            right: subMenuDirection === 'left' ? '100%' : 'auto',
            marginLeft: subMenuDirection === 'left' ? 0 : '8px',
            marginRight: subMenuDirection === 'left' ? '8px' : 0,
            background: '#0f172a',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px',
            width: '260px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
            zIndex: 101,
            padding: '8px 0',
            display: 'block', // Always visible when rendered conditionally
        }
    };

    return (
        <div ref={containerRef} style={styles.container}>
            <button
                onClick={toggleOpen}
                style={styles.trigger}
                onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = selectedModel?.providerColor || '#fff';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.background = 'rgba(30, 41, 59, 0.5)';
                }}
            >
                {selectedModel && (
                    <selectedModel.providerIcon size={16} color={selectedModel.providerColor} />
                )}
                <span style={{ fontWeight: '500' }}>{selectedModel?.name || 'Select Model'}</span>
                <ChevronDown size={14} color="#94a3b8" />
            </button>

            {/* Main Dropdown - Providers */}
            <div style={styles.dropdown} className="ms-dropdown">
                <div style={{ padding: '4px 16px 8px', fontSize: '11px', color: '#64748b', fontWeight: 'bold', textTransform: 'uppercase' }}>
                    Select Provider
                </div>
                {AI_MODELS.map((provider) => (
                    <div
                        key={provider.id}
                        className={`ms-provider-item ${activeProvider?.id === provider.id ? 'active' : ''}`}
                        style={{
                            ...styles.item,
                            background: activeProvider?.id === provider.id ? 'rgba(255,255,255,0.05)' : 'transparent',
                            color: activeProvider?.id === provider.id ? provider.color : '#cbd5e1'
                        }}
                        onClick={(e) => {
                            e.stopPropagation(); // Prevent closing main dropdown
                            setActiveProvider(activeProvider?.id === provider.id ? null : provider);
                        }}
                        onMouseEnter={(e) => {
                            if (activeProvider?.id !== provider.id) {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeProvider?.id !== provider.id) {
                                e.currentTarget.style.background = 'transparent';
                            }
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <provider.icon size={16} color={provider.color} />
                            <span>{provider.name}</span>
                        </div>
                        <ChevronRight size={14} color="#64748b" className="ms-chevron" />

                        {/* Sub Dropdown - Models */}
                        {activeProvider?.id === provider.id && (
                            <div style={styles.subDropdown} onClick={(e) => e.stopPropagation()} className="ms-sub-dropdown">
                                <div style={{ padding: '4px 16px 8px', fontSize: '11px', color: '#64748b', fontWeight: 'bold', textTransform: 'uppercase' }}>
                                    {provider.name} Models
                                </div>
                                {provider.models.map((model) => (
                                    <div
                                        key={model.id}
                                        style={{
                                            ...styles.item,
                                            background: selectedModelId === model.id ? 'rgba(0, 201, 114, 0.1)' : 'transparent',
                                        }}
                                        onClick={() => handleModelClick(model.id)}
                                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
                                        onMouseLeave={(e) => e.currentTarget.style.background = selectedModelId === model.id ? 'rgba(0, 201, 114, 0.1)' : 'transparent'}
                                    >
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <span style={{ color: '#fff', fontSize: '13px', fontWeight: '500' }}>{model.name}</span>
                                                    {model.executions && (
                                                        <span style={{ fontSize: '11px', color: '#64748b', background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px' }}>
                                                            {model.executions}
                                                        </span>
                                                    )}
                                                </div>
                                                {selectedModelId === model.id && <Check size={14} color="#00c972" />}
                                            </div>
                                            <span style={{ fontSize: '11px', color: '#94a3b8', display: 'block' }}>{model.description}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
            <style jsx>{`
                @media (max-width: 600px) {
                    .ms-dropdown {
                        width: 85vw !important;
                        left: -10px !important; /* Adjust alignment */
                    }
                    .ms-provider-item {
                        flex-wrap: wrap !important;
                    }
                    .ms-sub-dropdown {
                        position: relative !important;
                        top: 0 !important;
                        left: 0 !important;
                        right: 0 !important;
                        margin: 10px 0 0 0 !important;
                        width: 100% !important;
                        box-shadow: none !important;
                        border: 1px solid rgba(255,255,255,0.05) !important;
                        background: rgba(0,0,0,0.2) !important;
                    }
                    .ms-provider-item.active .ms-chevron {
                        transform: rotate(90deg);
                    }
                }
            `}</style>
        </div>
    );
};

export default ModelSelector;
