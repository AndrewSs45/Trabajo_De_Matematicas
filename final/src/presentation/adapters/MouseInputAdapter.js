let mousePosition = { x: 0, y: 0 };

// Acá capturamos el movimiento del mouse y actualizamos la posición
if (typeof window !== 'undefined') {
    window.onmousemove = (e) => {
        mousePosition.x = e.clientX;
        mousePosition.y = e.clientY;
    };
}

export function getMousePosition() {
  return mousePosition;
}