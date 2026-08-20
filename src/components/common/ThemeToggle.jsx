import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      setIsDark(false);
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    const themeStr = newTheme ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', themeStr);
    localStorage.setItem('theme', themeStr);
  };

  return (
    <button 
      onClick={toggleTheme}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        padding: '6px 14px',
        borderRadius: '50px',
        background: isDark ? '#1E293B' : '#F1F5F9',
        border: isDark ? '1px solid #334155' : '1px solid #E2E8F0',
        color: isDark ? '#E2E8F0' : '#334155',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        boxShadow: 'var(--shadow-sm)'
      }}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      <div style={{
        transition: 'transform 0.5s ease',
        transform: isDark ? 'rotate(180deg)' : 'rotate(0deg)',
        display: 'flex',
        alignItems: 'center'
      }}>
        {isDark ? <Moon size={16} color="#0ABFBC" /> : <Sun size={16} color="#FFB703" />}
      </div>
      <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>
        {isDark ? 'Dark Mode' : 'Light Mode'}
      </span>
    </button>
  );
}
