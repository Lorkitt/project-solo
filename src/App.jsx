import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Header } from './components/Header.jsx';
import { GlobalPlayer } from './components/GlobalPlayer.jsx';
import { Home } from './components/Home.jsx';
import { MoviePage } from './components/MoviePage.jsx';
import { RadioPage } from './components/RadioPage.jsx';
import { Login } from './components/Login.jsx';
import './App.css';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isOverheated, setIsOverheated] = useState(false);
  
  if (!isLoggedIn) {
    return <Login onLogin={setIsLoggedIn} />;
  }

  return (
    <div className={isOverheated ? "cyber-page overheated" : "cyber-page"}>
      <Header />
      
      <div style={{ textAlign: 'center', padding: '10px' }}>
        <button className="neon-btn" onClick={() => setIsOverheated(!isOverheated)}>
          ПЕРЕГРЕВ СИСТЕМЫ
        </button>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MoviePage />} />
        <Route path="/radio" element={<RadioPage />} />
      </Routes>

      <GlobalPlayer />
    </div>
  );
};

export default App;