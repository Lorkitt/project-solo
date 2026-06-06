import React from 'react';
import { Link } from 'react-router-dom';

export const Header = () => {
  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px 40px',
      background: 'rgba(9, 13, 22, 0.9)',
      borderBottom: '2px solid #00f0ff',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#00f0ff', textShadow: '0 0 10px #00f0ff' }}>
        NEON_HUB
      </div>
      
      <nav style={{ display: 'flex', gap: '20px' }}>
        <Link to="/" className="neon-btn" style={{ textDecoration: 'none' }}>КАТАЛОГ</Link>
        <Link to="/movie" className="neon-btn" style={{ textDecoration: 'none' }}>ФИЛЬМ</Link>
        <Link to="/radio" className="neon-btn" style={{ textDecoration: 'none' }}>РАДИО</Link>
      </nav>
    </header>
  );
};