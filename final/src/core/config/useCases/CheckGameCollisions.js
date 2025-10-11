/**
 * Acá verificamos las colisiones del juego: si un fuzzy fue atrapado o escapó.
 * @returns {{newFuzzies: Array<object>, caughtList: Array<object>, escapedCount: number}}
 */
export function checkGameCollisions(fuzzies, corral, canvasBounds) {
  let caughtList = [];
  let escapedCount = 0;

  const newFuzzies = fuzzies.filter(fuzzy => {
    // Esta parte es para verificar colisiones
    const inCorral = 
      fuzzy.x > corral.x &&
      fuzzy.x < corral.x + corral.width &&
      fuzzy.y > corral.y &&
      fuzzy.y < corral.y + corral.height;

    if (inCorral) {
      caughtList.push(fuzzy);
      return false; 
    }

    // Esta es para verificar si escapó del juego
    if (
      fuzzy.x < -10 || 
      fuzzy.x > canvasBounds.width + 10 ||
      fuzzy.y < -10 ||
      fuzzy.y > canvasBounds.height + 10
    ) {
      escapedCount++;
      return false;
    }

    return true;
  });

  return { newFuzzies, caughtList, escapedCount };
}