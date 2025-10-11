const FUZZY_COLORS = {
  blue: '#4fc3f7',
  green: '#81c784',
  pink: '#f06292',
  black: '#222',
  yellow: '#ffd600',
};

//Acá va el código para renderizar los fuzzies y el corral
function drawFuzzy(ctx, fuzzy) {
  // Esta animación hace que los fuzzies "vibran" ligeramente
  const timeOffset = Date.now();
  const vibrate = Math.sin(timeOffset / 100 + fuzzy.id * 10) * 2;
  const color = FUZZY_COLORS[fuzzy.color] || '#ccc';

  ctx.save();
  // Este es el cuerpo principal del fuzzy
  ctx.beginPath();
  ctx.arc(fuzzy.x, fuzzy.y + vibrate, fuzzy.radius, 0, 2 * Math.PI);
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 16;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#fff';
  ctx.stroke();
  
  // Estos son sus ojos
  ctx.beginPath();
  ctx.arc(fuzzy.x - 7, fuzzy.y + vibrate - 5, 2, 0, 2 * Math.PI);
  ctx.arc(fuzzy.x + 7, fuzzy.y + vibrate - 5, 2, 0, 2 * Math.PI);
  ctx.fillStyle = '#222';
  ctx.fill();
  
  // Acá le colocamos un sombrerito, suponiendo que tenga uno
  if (fuzzy.has_hat) {
      ctx.fillStyle = 'red';
      ctx.fillRect(fuzzy.x - 10, fuzzy.y + vibrate - fuzzy.radius - 10, 20, 10);
  }
  
  ctx.restore();
}

//Acá dibujamos todo el juego
export function renderGame(ctx, fuzzies, corral) {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    const grad = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
    grad.addColorStop(0, '#e3f6ff');
    grad.addColorStop(1, '#fffbe7');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    // Acá dibujamos el corral
    ctx.save();
    ctx.fillStyle = '#deb887';
    ctx.strokeStyle = '#8d5524';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.rect(corral.x, corral.y, corral.width, corral.height);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Acá dibujamos a nuestros queridos fuzzies
    fuzzies.forEach(fuzzy => {
        drawFuzzy(ctx, fuzzy);
    });
}