import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { moviesData } from '../data/movies';
import { Hero } from './Hero';
import { Soundtrack } from './Soundtrack';
import { Reviews } from './Reviews';

export const MoviePage = () => {
  const { id } = useParams();
  const movie = moviesData.find((m) => m.id === id);
  const [isFavorite, setIsFavorite] = useState(false);

  if (!movie) return <h1>404: Сектор не найден</h1>;

  return (
    <main style={{ padding: '40px 20px' }}>
      <Hero movie={movie} />
      
      {}
      <button 
        className="neon-btn" 
        onClick={() => setIsFavorite(!isFavorite)}
        style={{ margin: '20px 0', borderColor: isFavorite ? '#fff' : movie.color }}
      >
        {isFavorite ? "⭐ В БАЗЕ ДАННЫХ" : "☆ ДОБАВИТЬ В ИЗБРАННОЕ"}
      </button>

      <Soundtrack movie={movie} />
      <Reviews movie={movie} />
    </main>
  );
};