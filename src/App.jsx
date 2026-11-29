import { Suspense, useCallback, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import GameWorld from './game/GameWorld.jsx';
import Player from './game/Player.jsx';
import GameHUD from './ui/GameHUD.jsx';
import './App.css';

const villagers = {
  elder: {
    name: 'Mabika, gardienne du village',
    text: 'Bienvenue dans la clairière, voyageur. La forêt a ses chemins visibles et ses chemins secrets. Écoute avant de t’y aventurer.',
    next: 'Les anciens racontent qu’une lumière veille près de la rivière. Commence par découvrir notre village.',
  },
  artisan: {
    name: 'Orema, artisan',
    text: 'Chaque objet porte la mémoire de celles et ceux qui l’ont façonné. Ici, nous travaillons le bois, les fibres et la terre.',
    next: 'Quand tu seras prêt, je pourrai t’aider à préparer ton équipement pour le voyage.',
  },
};

export default function App() {
  const [nearby, setNearby] = useState(null);
  const [dialogue, setDialogue] = useState(null);

  const handleNearby = useCallback((id) => setNearby((current) => current === id ? current : id), []);
  const handleInteract = useCallback(() => {
    if (!nearby) return;
    setDialogue((current) => current?.id === nearby
      ? { id: nearby, page: current.page === 0 ? 1 : 0 }
      : { id: nearby, page: 0 });
  }, [nearby]);
  const closeDialogue = useCallback(() => setDialogue(null), []);

  return (
    <main className="game-shell">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 7, 14], fov: 55, near: 0.1, far: 180 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <GameWorld />
          <Player onNearbyChange={handleNearby} onInteract={handleInteract} />
        </Suspense>
      </Canvas>
      <GameHUD
        nearby={nearby}
        dialogue={dialogue ? { ...villagers[dialogue.id], page: dialogue.page } : null}
        onInteract={handleInteract}
        onCloseDialogue={closeDialogue}
      />
    </main>
  );
}
