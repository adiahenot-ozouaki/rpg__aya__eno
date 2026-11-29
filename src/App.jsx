import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sky } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function Scene() {
  const ref = useRef();

  // Mouvement clavier (Z Q S D)
  useFrame(() => {
    const speed = 0.2;
    if (keys['z']) ref.current.position.z -= speed;
    if (keys['s']) ref.current.position.z += speed;
    if (keys['q']) ref.current.position.x -= speed;
    if (keys['d']) ref.current.position.x += speed;
  });

  return (
    <>
      <color attach="background" args={['#87CEEB']} />
      <Sky sunPosition={[10, 15, 10]} />

      {/* Terrain */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#3d8c3d" />
      </mesh>

      {/* Arbre */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 6, 2]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[0, 4, 0]}>
        <sphereGeometry args={[3]} />
        <meshStandardMaterial color="#228B22" />
      </mesh>

      {/* Ton personnage bleu (Link-style) */}
      <mesh ref={ref} position={[5, 1.5, 10]}>
        <boxGeometry args={[1, 2, 1]} />
        <meshStandardMaterial color="#0000FF" />
      </mesh>
    </>
  );
}

const keys = {};

window.addEventListener('keydown', (e) => { keys[e.key.toLowerCase()] = true; });
window.addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });

function App() {
  return (
    <div style={{ height: '100vh', width: '100vw' }}>
      <Canvas>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <OrbitControls enableZoom={false} />
        <Scene />
      </Canvas>
    </div>
  );
}

export default App;