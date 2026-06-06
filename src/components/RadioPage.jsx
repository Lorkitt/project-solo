import React from 'react';
import { moviesData } from '../data/movies';

export const RadioPage = () => {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1 className="glitch-title" style={{ color: '#ff007f' }}>FM 84.0 SYNTHWAVE</h1>
      <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {moviesData.map((movie) => (
          <div key={movie.id} style={{ padding: '20px', border: `1px solid ${movie.color}` }}>
            <h3 style={{ color: movie.color }}>ЭФИР: {movie.title}</h3>
            <p>Сейчас звучит: {movie.mainTrack}</p>
          </div>
        ))}
      </div>
    </div>
  );
};