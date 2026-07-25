import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            style={toggleStyle}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="theme-toggle-btn"
        >
            {theme === 'dark' ? (
                <Sun size={20} color="#fbbf24" />
            ) : (
                <Moon size={20} color="#64748b" />
            )}
        </button>
    );
};

const toggleStyle = {
    background: 'transparent',
    border: '1px solid var(--border-color)',
    padding: '8px',
    borderRadius: '50%',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
};

export default ThemeToggle;
