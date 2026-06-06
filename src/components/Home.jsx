import React from 'react';
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <div style={{ padding: '40px 20px', textAlign: 'center' }}>
      <h1 className="glitch-title">КАТАЛОГ ДАННЫХ</h1>
      <p className="subtitle">Выберите файл для синхронизации</p>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', marginTop: '50px', flexWrap: 'wrap' }}>
        
        {}
        <div className="review-card" style={{ width: '300px', textAlign: 'left', border: '1px solid #00f0ff' }}>
          <h2 style={{ color: '#00f0ff', marginBottom: '10px' }}>INTERSTELLA 5555</h2>
          <p style={{ color: '#aaa', fontSize: '0.9rem', marginBottom: '20px' }}>
            Визуальная техно-опера от Daft Punk.
          </p>
          <Link to="/movie/interstella" className="neon-btn" style={{ textDecoration: 'none', display: 'inline-block' }}>
            ЗАГРУЗИТЬ
          </Link>
        </div>

        {}
        <div className="review-card" style={{ width: '300px', textAlign: 'left', border: '1px solid #ff007f' }}>
          <h2 style={{ color: '#ff007f', marginBottom: '10px' }}>DRIVE (2011)</h2>
          <p style={{ color: '#aaa', fontSize: '0.9rem', marginBottom: '20px' }}>
            Неоновый нуар и ночной синтвейв.
          </p>
          <Link to="/movie/drive" className="neon-btn" style={{ 
            textDecoration: 'none', display: 'inline-block', borderColor: '#ff007f', color: '#ff007f' 
          }}>
            ЗАГРУЗИТЬ
          </Link>
        </div>

      </div>
    </div>
  );
};