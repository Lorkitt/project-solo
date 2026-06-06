import React, { useState, useEffect } from 'react';

export const Reviews = ({ movie }) => {
  
  const [comments, setComments] = useState(movie.reviews);
  const [textInput, setTextInput] = useState("");

  useEffect(() => {
    setComments(movie.reviews);
  }, [movie.id, movie.reviews]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!textInput.trim()) { return; }

    const newComment = {
      id: Date.now(),
      text: textInput
    };

    setComments((prev) => { return [newComment, ...prev]; });
    return setTextInput("");
  };

  return (
    <section className="reviews-section" style={{ borderLeft: `2px solid ${movie.color}` }}>
      <h2 style={{ color: movie.color, marginBottom: '20px' }}>💬 БОРТОВОЙ ЖУРНАЛ ЗАМЕТОК</h2>
      
      <form onSubmit={handleSend}>
        <textarea
          className="cyber-input"
          rows="3"
          placeholder="Оставь свой отчет о просмотре здесь..."
          value={textInput}
          onChange={(e) => { return setTextInput(e.target.value); }}
          style={{ borderColor: '#444' }} 
        />
        <button 
          type="submit" 
          className="neon-btn"
          style={{ borderColor: movie.color, color: movie.color }}
        >
          ОТПРАВИТЬ ЗАПИСЬ
        </button>
      </form>

      <div style={{ marginTop: '20px' }}>
        {comments.map((item) => {
          return (
            <div key={item.id} className="review-card" style={{ borderLeft: `2px dashed ${movie.color}50` }}>
              <p style={{ color: movie.color, fontSize: '0.9rem', marginBottom: '5px' }}>
                📡 ID_LOG: {item.id}
              </p>
              <p style={{ lineHeight: '1.4' }}>{item.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};