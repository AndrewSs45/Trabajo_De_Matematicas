import React, { useRef } from 'react';
import useGameLoop from '../hooks/useGameLoop';
import HUD from './HUD';
import '../../assets/Styles/Components/Game.css';

const Game = ({ levelConfig, onGameEnd }) => {
  const canvasRef = useRef(null);

  // Este gameloop maneja la lógica del juego y actualiza el HUD
  const { caught, escaped, time } = useGameLoop(canvasRef, levelConfig, onGameEnd); 

  return (
    <div className="game-container">
      <HUD caught={caught} escaped={escaped} time={time} mission={levelConfig.mission} />
      <canvas 
        ref={canvasRef} 
        width={window.innerWidth} 
        height={window.innerHeight} 
        className="game-canvas"
      />
    </div>
  );
};

export default Game;