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

export default function GameHUD({ nearby, dialogue, onInteract, onCloseDialogue }) {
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
        <strong>Rencontrer les habitants</strong>
        <p>Approchez-vous des villageois et échangez avec eux.</p>
        <div className="quest-progress"><span style={{ width: nearby ? '55%' : '22%' }} /></div>
      </section>

      {nearby && !dialogue && (
        <button className="interact-prompt" onClick={onInteract}>
          <span className="interact-key">E</span>
          <span>Parler au villageois</span>
        </button>
      )}

      {dialogue && (
        <section className="dialogue-card" role="dialog" aria-modal="false" aria-label={dialogue.name}>
          <div className="dialogue-heading">
            <span className="dialogue-avatar">✦</span>
            <div><span className="eyebrow">RENCONTRE</span><strong>{dialogue.name}</strong></div>
          </div>
          <p>{dialogue.page === 0 ? dialogue.text : dialogue.next}</p>
          <div className="dialogue-actions">
            <button onClick={onCloseDialogue} className="dialogue-close">Fermer</button>
            <button onClick={onInteract} className="dialogue-next">{dialogue.page === 0 ? 'Continuer' : 'Réécouter'}</button>
          </div>
        </section>
      )}

      <div className="bottom-hint">
        <span className="keycap">Z Q S D</span><span>Se déplacer</span>
        <i /><span className="keycap">CLIC + GLISSER</span><span>Caméra</span>
      </div>

      <div className="touch-pad" aria-label="Commandes tactiles">
        {directions.map((item) => <DirectionButton key={item.key} item={item} />)}
      </div>
      {nearby && !dialogue && <button className="touch-interact" onClick={onInteract}>PARLER</button>}

      <div className="scene-caption">
        <span>GABON · FORÊT ÉQUATORIALE</span>
        <strong>La Forêt des Origines</strong>
      </div>
    </div>
  );
}
