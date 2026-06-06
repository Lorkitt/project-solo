import React, { useState } from 'react';

export const Login = ({ onLogin }) => {
  const [pass, setPass] = useState('');
  
  return (
    <div style={{ 
      height: '100vh', display: 'flex', flexDirection: 'column', 
      alignItems: 'center', justifyContent: 'center', background: '#000', gap: '20px' 
    }}>
      <h1 className="glitch-title">ACCESS_REQUIRED</h1>
      
      {}
      <div style={{ width: '100%', maxWidth: '300px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input 
          type="password" 
          value={pass} 
          onChange={(e) => setPass(e.target.value)} 
          className="cyber-input" 
          placeholder="ENTER CODE..." 
        />
        <button 
          className="neon-btn" 
          onClick={() => pass === '1234' ? onLogin(true) : alert('ACCESS DENIED')}
        >
          AUTH_INIT
        </button>
      </div>
    </div>
  );
};