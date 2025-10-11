import React from 'react';
import '../../assets/Styles/Components/MainMenu.css';

const MainMenu = ({ onStart, difficulty, setDifficulty }) => (
  <div className="main-menu-container">
    <div className="main-menu-card">
      <h1 className="main-menu-title">Proyecto Final</h1>
      <div className="main-menu-controls">
        <label htmlFor="difficulty">Dificultad:</label>
        <select 
          id="difficulty" 
          value={difficulty} 
          onChange={e => setDifficulty(e.target.value)} 
          className="main-menu-select"
        >
          <option value="easy">Fácil</option>
          <option value="normal">Normal</option>
          <option value="hard">Difícil</option>
        </select>
        <button onClick={onStart} className="main-menu-button">Jugar</button>
      </div>
      <div className="main-menu-info">
        <strong>Este proyecto, va con el tema de Conjuntos</strong>
      </div>
    </div>
  </div>
);

export default MainMenu;