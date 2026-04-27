import React from 'react';
import Playerslist from './Playerslist';
import Player from './Player'
import Players from './Players'

function App() {
  const fut26Theme = {
    backgroundColor: '#000000',
    minHeight: '100vh',
    textAlign: 'center',
    padding: '20px',
  };

  const titleStyle = {
    color: '#00ffff', // Cyan
    fontSize: '4rem',
    fontWeight: '900',
    textShadow: '0 0 15px #00ffff',
    marginBottom: '30px'
  };

  return (
    <div style={fut26Theme}>
      <h1 style={titleStyle}>FUT26</h1>
      <Playerslist/>
    </div>
  );
}

export default App;