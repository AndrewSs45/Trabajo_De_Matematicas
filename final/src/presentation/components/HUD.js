import React from 'react';
import '../../assets/Styles/Components/HUD.css'; 

const HUD = ({ caught = 0, escaped = 0, time = 120, mission = '' }) => (
  <div className="hud-container">
    <div><strong>Atrapados:</strong> {caught}</div>
    <div><strong>Escapados:</strong> {escaped}</div>
    <div><strong>Tiempo:</strong> {Math.max(0, Math.floor(time))}s</div>
    <div className="hud-mission">{mission}</div>
  </div>
);

export default HUD;