import React, { useState } from 'react';

export const Soundtrack = ({ movie }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlayback = () => {
    return setIsPlaying((prev) => { return !prev; });
  };

  return (
   
    <section className="soundtrack-section" style={{ borderLeft: `2px solid ${movie.color}` }}>
      <h2 style={{ color: movie.color }}>🔊 АУДИОПОТОК СИСТЕМЫ</h2>
      
      <div className="player-box" style={{ borderLeft: `4px solid ${movie.color}` }}>
        <button 
          className="neon-btn" 
          onClick={togglePlayback}
          style={{ 
            borderColor: movie.color, 
            color: movie.color,
            boxShadow: isPlaying ? `0 0 15px ${movie.color}` : 'none'
          }}
        >
          {isPlaying ? "⏹ СТОП" : "▶ СТАРТ"}
        </button>
        <p style={{ color: isPlaying ? movie.color : '#666' }}>
          {isPlaying ? `Трансляция: ${movie.mainTrack} (Синхронизация успешна)` : "Сигнал приостановлен"}
        </p>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {}
        {movie.tracklist.map((track, index) => {
          return (
            <li key={index} className="review-card" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>0{index + 1}. {track}</span>
              <span style={{ color: movie.color }}>AUDIO_DATA</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
};