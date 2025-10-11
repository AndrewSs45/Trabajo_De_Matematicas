/**
 * Acá aplicamos la lógica de movimiento de los fuzzies
 * @param {Array<object>} fuzzies 
 * @param {object} mousePosition
 * @returns {Array<object>}
 */
export function updateFuzzyPositions(fuzzies, mousePosition) {
  return fuzzies.map(fuzzy => {
    const dx = fuzzy.x - mousePosition.x;
    const dy = fuzzy.y - mousePosition.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    // Esta es la lógica de la distancia mínima para que el fuzzy se mueva
    if (dist < fuzzy.sensitivity) {
      const angle = Math.atan2(dy, dx);
      // Acá retornamos el nuevo estado del fuzzy
      return {
        ...fuzzy,
        x: fuzzy.x + Math.cos(angle) * fuzzy.speed,
        y: fuzzy.y + Math.sin(angle) * fuzzy.speed,
      };
    }
    
    return fuzzy;
  });
}