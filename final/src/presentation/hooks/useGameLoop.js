import { useEffect, useRef, useReducer, useMemo } from 'react';
import { updateFuzzyPositions } from '../../core/config/useCases/HandleFuzzyMovement';
import { checkGameCollisions } from '../../core/config/useCases/CheckGameCollisions';
import { isMissionFuzzy } from '../../core/config/useCases/CheckMissionRules';
import { checkWinCondition } from '../../core/config/useCases/CheckWinCondition';
import { getCorralConfig } from '../../core/config/CorralConfig'; 
import { renderGame } from '../adapters/FuzzyRenderer'; 
import { getMousePosition } from '../adapters/MouseInputAdapter'; 

const initialTime = 120;

// El estado del juego se maneja con useReducer para mayor claridad
const gameReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_STATE':
      return { ...state, ...action.payload };
    case 'RESET_LEVEL':
      return { 
        fuzzies: action.payload.initialFuzzies,
        time: initialTime, 
        escaped: 0, 
        caughtMission: [],
        caughtDistractor: false,
        running: true,
      };
    default:
      return state;
  }
};

const useGameLoop = (canvasRef, levelConfig, onGameEnd) => { 
  
  const [gameState, dispatch] = useReducer(gameReducer, {
    fuzzies: levelConfig.fuzzies,
    time: initialTime, 
    escaped: 0,
    caughtMission: [],
    caughtDistractor: false,
    running: true,
  }, (initialState) => ({ ...initialState, fuzzies: levelConfig.fuzzies }));
  
  const animationRef = useRef({});
  
  const missionIds = useMemo(() => {
    return levelConfig.fuzzies.filter(f => isMissionFuzzy(f, levelConfig.mission)).map(f => f.id);
  }, [levelConfig]);

  const missionFuzzyCount = missionIds.length;

  useEffect(() => {
    // Se reinicia el estado del juego cuando cambia la configuración del nivel (Por ejemplo, cuando subimos de nivel)
    dispatch({ type: 'RESET_LEVEL', payload: { initialFuzzies: levelConfig.fuzzies } });
  }, [levelConfig]);
  
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const bounds = { width: canvas.width, height: canvas.height };
    const corral = getCorralConfig(bounds.width, bounds.height); 

    let lastTimestamp = performance.now();
    
    const gameLoop = (timestamp) => {
      const delta = (timestamp - lastTimestamp) / 1000;
      lastTimestamp = timestamp;

      //En este espacio utilizamos el estado almacenado en el ref para evitar dependencias innecesarias
      const currentState = animationRef.current.state; 
      if (!currentState || !currentState.running) return;

      // Este input sirve para que los fuzzies se muevan hacia el mouse
      const mousePosition = getMousePosition();

      // Este updatedFuzzies es el nuevo array de fuzzies con posiciones actualizadas
      let updatedFuzzies = updateFuzzyPositions(currentState.fuzzies, mousePosition);
      const { newFuzzies, caughtList, escapedCount } = checkGameCollisions(updatedFuzzies, corral, bounds);
      
      let newEscaped = currentState.escaped + escapedCount;
      let newCaughtMission = [...currentState.caughtMission];
      let newCaughtDistractor = currentState.caughtDistractor;

      caughtList.forEach(fuzzy => {
        if (missionIds.includes(fuzzy.id)) {
          if (!newCaughtMission.includes(fuzzy.id)) newCaughtMission.push(fuzzy.id);
        } else {
          newCaughtDistractor = true; 
        }
      });
      
      const newTime = currentState.time - delta;
      
      // Acá verificamos si ganamos o perdimos
      const { win, lose } = checkWinCondition({ 
          missionFuzzyCount, 
          caughtMissionCount: newCaughtMission.length, 
          caughtDistractor: newCaughtDistractor, 
          remainingTime: newTime
      });

      // Acá renderizamos el juego
      renderGame(ctx, newFuzzies, corral); 
      
      // Acá actualizamos los estados del juego
      const newState = {
          fuzzies: newFuzzies,
          escaped: newEscaped,
          caughtMission: newCaughtMission,
          caughtDistractor: newCaughtDistractor,
          caughtMissionCount: newCaughtMission.length,
          missionFuzzyCount: missionFuzzyCount,
          time: newTime,
          running: !win && !lose,
      };

      //Este dipach es para actualizar el estado que usamos en la UI
      dispatch({ type: 'UPDATE_STATE', payload: newState });

      // Acá almacenamos el nuevo estado en el ref para el próximo frame
      animationRef.current.state = newState;
      
      // Este onGameEnd es para notificar a la UI que el juego terminó
      if (win || lose) {
        onGameEnd({ ...newState, win: win });
      } else {
        animationRef.current.id = requestAnimationFrame(gameLoop);
      }
    };
    
    // Acá iniciamos un bucle de juego si el estado es running
    if (gameState.running) {
        animationRef.current.state = gameState;
        animationRef.current.id = requestAnimationFrame(gameLoop);
    }
    
    // Este animationId es para limpiar el loop cuando el componente se desmonte o cambien las dependencias
    const animationId = animationRef.current.id;
    return () => cancelAnimationFrame(animationId);
    
  }, [canvasRef, onGameEnd, missionIds, missionFuzzyCount, gameState.running]); 

  //Acá retornamos solo los datos que la UI necesita
  return {
    caught: gameState.caughtMission.length, 
    escaped: gameState.escaped,
    time: gameState.time,
  };
};

export default useGameLoop;