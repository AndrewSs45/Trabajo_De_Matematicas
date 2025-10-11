import { createFuzzy, generateRandomFuzzies } from '../../domain/Fuzzy'; // CORREGIDO: ahora busca en '../../domain/Fuzzy'

const baseLevels = [
  // Este es el nivel 1
  {
    mission: "SELECT * FROM Fuzzies WHERE color = 'blue' OR color = 'green';",
    fuzzies: [
      createFuzzy(1, 'blue', 200, 300, 2, 120, 28),
      createFuzzy(2, 'green', 400, 350, 2.5, 100, 28),
      createFuzzy(3, 'blue', 600, 250, 2, 120, 28),
      createFuzzy(4, 'green', 800, 400, 2.5, 100, 28),
      createFuzzy(5, 'blue', 1000, 200, 2, 120, 28),
      ...generateRandomFuzzies(3, ['blue', 'green']),
    ],
  },
  // Este es el nivel 2
  {
    mission: "SELECT * FROM Fuzzies WHERE color IN ('blue', 'green', 'pink');",
    fuzzies: [
      createFuzzy(6, 'blue', 250, 320, 2, 120, 28),
      createFuzzy(7, 'green', 420, 370, 2.5, 100, 28),
      createFuzzy(8, 'pink', 650, 270, 3, 90, 28),
      createFuzzy(9, 'blue', 850, 420, 2, 120, 28),
      createFuzzy(10, 'green', 1050, 220, 2.5, 100, 28),
      createFuzzy(11, 'pink', 700, 350, 3, 90, 28),
      ...generateRandomFuzzies(4, ['blue', 'green', 'pink']),
    ],
  },
  // Este es el nivel 3
  {
    mission: "SELECT * FROM Fuzzies WHERE color = 'yellow';",
    fuzzies: [
      createFuzzy(12, 'yellow', 300, 300, 3.5, 80, 28),
      createFuzzy(13, 'yellow', 500, 350, 3.5, 80, 28),
      createFuzzy(14, 'yellow', 700, 250, 3.5, 80, 28),
      createFuzzy(15, 'yellow', 900, 400, 3.5, 80, 28),
      ...generateRandomFuzzies(3, ['yellow']),
    ],
  },
  // Este es el nivel 4
  {
    mission: "SELECT * FROM Fuzzies WHERE color = 'blue' AND has_hat = TRUE;",
    fuzzies: [
      createFuzzy(16, 'blue', 200, 300, 2, 120, 28, true),
      createFuzzy(17, 'blue', 400, 350, 2, 120, 28, true),
      createFuzzy(18, 'blue', 600, 250, 2, 120, 28, false),
      createFuzzy(19, 'green', 800, 400, 2.5, 100, 28, true),
      createFuzzy(20, 'pink', 1000, 200, 3, 90, 28, true),
      ...generateRandomFuzzies(4, [], { has_hat: Math.random() > 0.5 }),
    ],
  },
  // Este es el nivel 5
  {
    mission: "SELECT * FROM Fuzzies WHERE has_hat = TRUE AND color = 'blue';",
    fuzzies: [
      createFuzzy(21, 'blue', 250, 320, 2, 120, 28, true),
      createFuzzy(22, 'blue', 420, 370, 2, 120, 28, true),
      createFuzzy(23, 'blue', 650, 270, 2, 120, 28, false),
      createFuzzy(24, 'green', 850, 420, 2.5, 100, 28, true),
      createFuzzy(25, 'pink', 1050, 220, 3, 90, 28, true),
      ...generateRandomFuzzies(4, [], { has_hat: Math.random() > 0.5 }),
    ],
  },
  // Este es el nivel 6
  {
    mission: "SELECT * FROM Fuzzies WHERE color = 'blue' AND has_hat = TRUE AND size = 'small';",
    fuzzies: [
      createFuzzy(26, 'blue', 300, 300, 2, 120, 18, true, 'small'),
      createFuzzy(27, 'blue', 500, 350, 2, 120, 18, true, 'small'),
      createFuzzy(28, 'blue', 700, 250, 2, 120, 28, true, 'normal'),
      createFuzzy(29, 'green', 900, 400, 2.5, 100, 18, true, 'small'),
      createFuzzy(30, 'pink', 1100, 200, 3, 90, 18, true, 'small'),
      ...generateRandomFuzzies(4, [], { has_hat: Math.random() > 0.5, size: Math.random() > 0.5 ? 'small' : 'normal' }),
    ],
  },
  // Este es el nivel 7
  {
    mission: "SELECT * FROM Fuzzies WHERE color = 'black' OR color = 'pink_corral_is_empty'; - Cuidado: pink_corral_is_empty es un distractor.",
    fuzzies: [
      createFuzzy(31, 'black', 200, 300, 1.5, 150, 28),
      createFuzzy(32, 'black', 400, 350, 1.5, 150, 28),
      ...generateRandomFuzzies(5, ['black']),
    ],
  },
  // Este es el nivel 8
  {
    mission: "SELECT * FROM Fuzzies WHERE color = 'blue' AND color = 'pink'; - Condición imposible.",
    fuzzies: [
      ...generateRandomFuzzies(7, []), // ningún fuzzy cumple la condición
    ],
  },
  // Este es el nivel 9
  {
    mission: "SELECT * FROM Fuzzies WHERE color = 'blue' OR (color = 'pink' AND has_hat = TRUE);",
    fuzzies: [
      createFuzzy(33, 'blue', 250, 320, 2, 120, 28),
      createFuzzy(34, 'blue', 420, 370, 2, 120, 28),
      createFuzzy(35, 'pink', 650, 270, 3, 90, 28, true),
      createFuzzy(36, 'pink', 850, 420, 3, 90, 28, false),
      ...generateRandomFuzzies(5, []),
    ],
  },
  // Este es el nivel 10
  {
    mission: "SELECT * FROM Fuzzies WHERE has_hat = TRUE AND (color = 'pink' OR color = 'green');",
    fuzzies: [
      createFuzzy(37, 'pink', 300, 300, 3, 90, 28, true),
      createFuzzy(38, 'green', 500, 350, 2.5, 100, 28, true),
      createFuzzy(39, 'pink', 700, 250, 3, 90, 28, false),
      createFuzzy(40, 'green', 900, 400, 2.5, 100, 28, false),
      ...generateRandomFuzzies(5, []),
    ],
  },
];

export const TOTAL_LEVELS = baseLevels.length;

//Acá obtenemos la configuración del nivel según la dificultad
export function getLevelConfig(levelIndex, difficulty) {
  if (levelIndex < 0 || levelIndex >= baseLevels.length) {
    throw new Error(`Invalid level index: ${levelIndex}`);
  }
  
  const base = baseLevels[levelIndex];
  let fuzzies = base.fuzzies.map(f => ({ ...f }));
  
  const speedMultiplier = { easy: 0.7, normal: 1.0, hard: 1.3 }[difficulty] || 1.0;

  fuzzies = fuzzies.map(f => ({ 
      ...f, 
      speed: f.speed * speedMultiplier 
  }));

  if (difficulty === 'hard') {
    // Acá duplicamos los fuzzies para aumentar la dificultad
    fuzzies.push(...base.fuzzies.map((f, i) => ({ 
        ...f, 
        id: 20000 + f.id,
        x: f.x + 40, 
        y: f.y + 40,
        speed: f.speed * speedMultiplier 
    }))); 
  }

  return { ...base, fuzzies };
}