import React, { useState } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

const HelpAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [messages, setMessages] = useState([
        { role: 'assistant', text: 'Hi! How can I help you today?' }
    ]);

    const toggleOpen = () => setIsOpen(!isOpen);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        setMessages(prev => [...prev, { role: 'user', text: inputValue }]);

        // Mock response
        setTimeout(() => {
            setMessages(prev => [...prev, { role: 'assistant', text: "I'm a demo assistant. Backend connection coming soon!" }]);
        }, 1000);

        setInputValue('');
    };

    return (
        <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 9999, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', fontFamily: 'Inter, sans-serif' }}>

            {/* Chat Card */}
            <div style={{
                width: '350px',
                height: '500px',
                background: 'rgba(15, 23, 42, 0.95)',
                backdropFilter: 'blur(12px)',
                borderRadius: '16px',
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                display: isOpen ? 'flex' : 'none',
                flexDirection: 'column',
                marginBottom: '15px',
                transformOrigin: 'bottom right',
                animation: isOpen ? 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)' : 'none', // Simple toggle
                overflow: 'hidden'
            }}>
                {/* Header */}
                <div style={{ padding: '16px', background: 'linear-gradient(to right, #a855f7, #ec4899)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'white' }}>
                        <Bot size={20} />
                        <span style={{ fontWeight: '600' }}>AI Assistant</span>
                    </div>
                    <button onClick={toggleOpen} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white' }}>
                        <X size={18} />
                    </button>
                </div>

                {/* Messages */}
                <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {messages.map((msg, i) => (
                        <div key={i} style={{
                            alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                            background: msg.role === 'user' ? '#a855f7' : '#334155',
                            color: 'white',
                            padding: '10px 14px',
                            borderRadius: '12px',
                            maxWidth: '80%',
                            fontSize: '14px',
                            lineHeight: '1.4'
                        }}>
                            {msg.text}
                        </div>
                    ))}
                </div>

                {/* Input */}
                <form onSubmit={handleSendMessage} style={{ padding: '12px', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', gap: '8px' }}>
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Type a message..."
                        style={{
                            flex: 1,
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '20px',
                            padding: '10px 16px',
                            color: 'white',
                            outline: 'none',
                            fontSize: '14px'
                        }}
                    />
                    <button type="submit" style={{ background: '#a855f7', border: 'none', borderRadius: '50%', width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white' }}>
                        <Send size={16} />
                    </button>
                </form>
            </div>

            {/* Floating Toggle Button */}
            <button
                onClick={toggleOpen}
                style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '30px',
                    background: 'linear-gradient(135deg, #a855f7, #ec4899)',
                    border: 'none',
                    boxShadow: '0 10px 25px -5px rgba(168, 85, 247, 0.5)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    transform: isOpen ? 'rotate(90deg) scale(0.9)' : 'rotate(0) scale(1)'
                }}
                onMouseOver={(e) => !isOpen && (e.currentTarget.style.transform = 'scale(1.1)')}
                onMouseOut={(e) => !isOpen && (e.currentTarget.style.transform = 'scale(1)')}
            >
                {isOpen ? <X size={28} color="white" /> : <MessageCircle size={28} color="white" />}
            </button>

            <style>
                {`
                @keyframes slideIn {
                    from { opacity: 0; transform: translateY(20px) scale(0.95); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }
                `}
            </style>
        </div>
    );
};

export default HelpAssistant;
