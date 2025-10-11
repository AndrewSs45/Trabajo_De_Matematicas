import React, { useState } from 'react';
import MainMenu from './presentation/components/MainMenu';
import Game from './presentation/components/Game';     
import ResultScreen from './presentation/components/ResultScreen';
import { getLevelConfig, TOTAL_LEVELS } from './core/config/useCases/ManageLevels';
import './App.css';

function App() {
  const [started, setStarted] = useState(false);
  const [difficulty, setDifficulty] = useState('easy');
  const [level, setLevel] = useState(0);
  const [result, setResult] = useState(null);

  const handleStart = () => {
    setStarted(true);
    setLevel(0);
    setResult(null);
  };

  const handleGameEnd = (res) => {
    setResult(res);
  };

  const handleNextLevel = () => {
    setResult(null);
    if (level < TOTAL_LEVELS - 1) {
      setLevel(level + 1);
    } else {
      // Esta parte indica el fin del juego y el regreso al menú principal
      setStarted(false);
      setLevel(0);
    }
  };

  const handleRetry = () => {
    setResult(null);
  };
  
  const levelConfig = started && !result ? getLevelConfig(level, difficulty) : null;

  return (
    <div className="App">
      {!started ? (
        <MainMenu onStart={handleStart} difficulty={difficulty} setDifficulty={setDifficulty} />
      ) : result ? (
        <ResultScreen
          result={result}
          onNext={handleNextLevel}
          onRetry={handleRetry}
          isLast={level === TOTAL_LEVELS - 1}
        />
      ) : levelConfig ? (
        <Game
          levelConfig={levelConfig}
          onGameEnd={handleGameEnd}
        />
      ) : null }
    </div>
  );
}

export default App;