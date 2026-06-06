import React, { useState } from 'react';

export const Hero = ({ movie }) => {
  const [likes, setLikes] = useState(0);

  
  const addLike = () => {
    setLikes((prev) => prev + 1);
  };

  return (
    <section style={{ borderBottom: `2px solid ${movie.color}`, paddingBottom: '20px' }}>
      <h1 style={{ color: movie.color }}>{movie.title}</h1>
      <p style={{ color: '#ccc' }}>{movie.desc}</p>
      
      <button 
        className="neon-btn"
        onClick={addLike} 
        style={{ 
          borderColor: movie.color, 
          color: movie.color,
          marginTop: '20px'
        }}
      >
        🌌 СИСТЕМНЫЙ РЕЗОНАНС (ЛАЙКИ: {likes})
      </button>
    </section>
  );
};