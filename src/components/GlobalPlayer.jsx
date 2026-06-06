import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { moviesData } from '../data/movies';

export const GlobalPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const location = useLocation(); 

 
  const movieId = location.pathname.split('/')[2];
  const currentMovie = moviesData.find(m => m.id === movieId);

  
  useEffect(() => {
    setIsPlaying(false);
    if (audioRef.current) audioRef.current.pause();
  }, [location.pathname]);

  if (!currentMovie) return null; 

  return (
    <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: '#030712', padding: '15px 40px', borderTop: `1px solid ${currentMovie.color}` }}>
      <audio ref={audioRef} src={currentMovie.audioUrl} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: currentMovie.color }}>NOW PLAYING: {currentMovie.mainTrack}</span>
        <button className="neon-btn" onClick={() => {
          isPlaying ? audioRef.current.pause() : audioRef.current.play();
          setIsPlaying(!isPlaying);
        }}>
          {isPlaying ? "⏹ ПАУЗА" : "▶ ИГРАТЬ"}
        </button>
      </div>
    </div>
  );
};