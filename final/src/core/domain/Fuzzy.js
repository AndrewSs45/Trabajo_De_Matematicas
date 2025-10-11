//Acá creamos la entidad Fuzzy y funciones para generarlos
export function createFuzzy(id, color, x, y, speed, sensitivity, radius, has_hat = false, size = 'normal') {
  return { id, color, x, y, speed, sensitivity, radius, has_hat, size };
}

//Este array sirve para asignar colores a los fuzzies
export function generateRandomFuzzies(count, excludeColors = [], props = {}) {
  const colors = ['blue', 'green', 'pink', 'black', 'yellow'];
  let fuzzies = [];
  for (let i = 0; i < count; i++) {
    let color;
    do {
      color = colors[Math.floor(Math.random() * colors.length)];
    } while (excludeColors.includes(color));
    
    // Acá generamos posiciones aleatorias dentro de la ventana
    const x = 100 + Math.random() * (window.innerWidth - 200);
    const y = 100 + Math.random() * (window.innerHeight - 200);

    fuzzies.push(createFuzzy(
      10000 + i,
      color, 
      x, 
      y, 
      2 + Math.random(), 
      80 + Math.random() * 80, 
      props.size === 'small' ? 18 : 28, 
      props.has_hat || false, 
      props.size || 'normal'
    ));
  }
  return fuzzies;
}