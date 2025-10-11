import React from 'react';
import '../../assets/Styles/Components/ResultScreen.css';

function ResultScreen({ result, onNext, onRetry, isLast }) {
  //Esta es la lógica que determina si el jugador ha ganado o perdido
  const win = result.caughtMissionCount === result.missionFuzzyCount && !result.caughtDistractor;
  
  return (
    <div className="result-screen-container">
      <div className="result-card">
        <h2 className={win ? 'result-title-win' : 'result-title-lose'}>
          {win ? 'Felicidades, Ganaste!!' : 'Que noob, intenta de nuevo'}
        </h2>
        <div className="result-stats">
          <strong>Objetivo:</strong> {result.missionFuzzyCount}<br />
          <strong>Capturados:</strong> {result.caughtMissionCount}<br />
          <strong>Escapados:</strong> {result.escaped}<br />
          <strong>Tiempo restante:</strong> {Math.max(0, Math.floor(result.time))}s<br />
          <strong>Puntuación:</strong> {Math.floor((result.caughtMissionCount * Math.max(0, result.time)) / 10)}
        </div>
        {win ? (
          <button onClick={onNext} className="result-button">{isLast ? 'Volver al menú' : 'Siguiente nivel'}</button>
        ) : (
          <button onClick={onRetry} className="result-button">Reintentar</button>
        )}
      </div>
    </div>
  );
}

export default ResultScreen;