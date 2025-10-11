//Acá determinamos si el fuzzy cumple con las reglas de la misión
export function isMissionFuzzy(fuzzy, mission) {
  if (mission.includes("color = 'blue' OR color = 'green'")) {
    return fuzzy.color === 'blue' || fuzzy.color === 'green';
  }
  if (mission.includes("color IN ('blue', 'green', 'pink')")) {
    return ['blue', 'green', 'pink'].includes(fuzzy.color);
  }
  if (mission.includes("color = 'yellow'")) {
    return fuzzy.color === 'yellow';
  }
  if (mission.includes("color = 'blue' AND has_hat = TRUE")) {
    return fuzzy.color === 'blue' && fuzzy.has_hat;
  }
  if (mission.includes("has_hat = TRUE AND color = 'blue'")) {
    return fuzzy.color === 'blue' && fuzzy.has_hat;
  }
  if (mission.includes("color = 'blue' AND has_hat = TRUE AND size = 'small'")) {
    return fuzzy.color === 'blue' && fuzzy.has_hat && fuzzy.size === 'small';
  }
  if (mission.includes("color = 'black' OR color = 'pink_corral_is_empty'")) {
    return fuzzy.color === 'black'; 
  }
  if (mission.includes("color = 'blue' AND color = 'pink'")) {
    return false; 
  }
  if (mission.includes("color = 'blue' OR (color = 'pink' AND has_hat = TRUE)")) {
    return fuzzy.color === 'blue' || (fuzzy.color === 'pink' && fuzzy.has_hat);
  }
  if (mission.includes("has_hat = TRUE AND (color = 'pink' OR color = 'green')")) {
    return fuzzy.has_hat && (fuzzy.color === 'pink' || fuzzy.color === 'green');
  }
  return false;
}