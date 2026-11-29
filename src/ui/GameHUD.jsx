import { setVirtualKey } from '../game/controls.js';
import './GameHUD.css';

const directions = [
  { key: 'z', label: '↑', className: 'up' },
  { key: 'q', label: '←', className: 'left' },
  { key: 's', label: '↓', className: 'down' },
  { key: 'd', label: '→', className: 'right' },
];

function DirectionButton({ item }) {
  return (
    <button
      className={`direction-key ${item.className}`}
      aria-label={`Déplacement ${item.key}`}
      onPointerDown={(event) => {
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        setVirtualKey(item.key, true);
      }}
      onPointerUp={() => setVirtualKey(item.key, false)}
      onPointerCancel={() => setVirtualKey(item.key, false)}
      onLostPointerCapture={() => setVirtualKey(item.key, false)}
    >
      {item.label}
    </button>
  );
}

export default function GameHUD() {
  return (
    <div className="game-ui">
      <header className="top-bar">
        <div className="brand-mark">
          <span className="brand-symbol">✦</span>
          <div><strong>AYA ENO</strong><small>LES TERRES DES ORIGINES</small></div>
        </div>
        <div className="chapter-pill"><span className="status-dot" /> PROLOGUE · LA CLAIRIÈRE</div>
      </header>

      <section className="quest-card">
        <span className="eyebrow">OBJECTIF ACTUEL</span>
        <strong>Rejoindre le village</strong>
        <p>Suivez le sentier et découvrez les habitants de la clairière.</p>
        <div className="quest-progress"><span /></div>
      </section>

      <div className="bottom-hint">
        <span className="keycap">Z Q S D</span><span>Se déplacer</span>
        <i />
        <span className="keycap">CLIC + GLISSER</span><span>Orienter la caméra</span>
      </div>

      <div className="touch-pad" aria-label="Commandes tactiles">
        {directions.map((item) => <DirectionButton key={item.key} item={item} />)}
      </div>

      <div className="scene-caption">
        <span>GABON · FORÊT ÉQUATORIALE</span>
        <strong>La Forêt des Origines</strong>
      </div>
    </div>
  );
}
