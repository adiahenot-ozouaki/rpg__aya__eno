import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import GameWorld from './game/GameWorld.jsx';
import Player from './game/Player.jsx';
import GameHUD from './ui/GameHUD.jsx';
import './App.css';

export default function App() {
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
          <Player />
        </Suspense>
      </Canvas>
      <GameHUD />
    </main>
  );
}
