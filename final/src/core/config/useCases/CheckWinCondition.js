
export function checkWinCondition({ missionFuzzyCount, caughtMissionCount, caughtDistractor, remainingTime }) {
    
    // Acá determinamos la victoria o derrota del jugador.
    const win = caughtMissionCount === missionFuzzyCount && !caughtDistractor;
    
    const lose = caughtDistractor || remainingTime <= 0;

    return { win, lose };
}