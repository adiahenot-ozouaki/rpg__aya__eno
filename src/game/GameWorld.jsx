import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import Villager from './Villager.jsx';

function Tree({ position, scale = 1, variant = 0 }) {
  const leafColors = ['#234c35', '#315c3a', '#1e422f', '#42613a'];
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 2.1, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.22, 0.42, 4.2, 8]} />
        <meshStandardMaterial color="#493323" roughness={1} />
      </mesh>
      <mesh position={[0, 4.15, 0]} castShadow>
        <sphereGeometry args={[1.75, 12, 10]} />
        <meshStandardMaterial color={leafColors[variant % leafColors.length]} roughness={0.96} />
      </mesh>
      <mesh position={[-0.8, 3.75, 0.25]} castShadow>
        <sphereGeometry args={[1.1, 10, 9]} />
        <meshStandardMaterial color={leafColors[(variant + 1) % leafColors.length]} roughness={1} />
      </mesh>
      <mesh position={[0.75, 3.9, -0.25]} castShadow>
        <sphereGeometry args={[1.2, 10, 9]} />
        <meshStandardMaterial color={leafColors[(variant + 2) % leafColors.length]} roughness={1} />
      </mesh>
      <mesh position={[0, 3.3, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.045, 0.07, 3.1, 6]} />
        <meshStandardMaterial color="#57402c" roughness={1} />
      </mesh>
    </group>
  );
}

function Fern({ position, scale = 1, tint = '#477044' }) {
  return (
    <group position={position} scale={scale}>
      {[0, 1, 2, 3, 4].map((leaf) => (
        <mesh key={leaf} position={[Math.sin(leaf * 1.25) * 0.22, 0.42 + (leaf % 2) * 0.08, Math.cos(leaf * 1.25) * 0.22]} rotation={[0.5, leaf * 1.25, (leaf - 2) * 0.13]} castShadow>
          <coneGeometry args={[0.16, 0.95, 5]} />
          <meshStandardMaterial color={tint} roughness={1} />
        </mesh>
      ))}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.018, 0.025, 0.7, 5]} />
        <meshStandardMaterial color="#7c8a50" />
      </mesh>
    </group>
  );
}

function Hut({ position, rotation = 0, wall = '#876044', roof = '#493628' }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.45, 1.55, 2.1, 8]} />
        <meshStandardMaterial color={wall} roughness={1} />
      </mesh>
      <mesh position={[0, 2.45, 0]} rotation={[0, Math.PI / 8, 0]} castShadow>
        <coneGeometry args={[1.95, 1.35, 8]} />
        <meshStandardMaterial color={roof} roughness={1} />
      </mesh>
      <mesh position={[0, 0.75, 1.53]}>
        <boxGeometry args={[0.62, 1.35, 0.08]} />
        <meshStandardMaterial color="#241d17" />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 0.12, 8]} />
        <meshStandardMaterial color="#9a7854" roughness={1} />
      </mesh>
      {[-0.9, 0.9].map((x) => (
        <mesh key={x} position={[x, 1.1, 1.12]} rotation={[0.08, 0, -0.12]} castShadow>
          <cylinderGeometry args={[0.055, 0.07, 2.05, 6]} />
          <meshStandardMaterial color="#59402d" />
        </mesh>
      ))}
    </group>
  );
}

function Rock({ position, scale = 1 }) {
  return (
    <mesh position={position} scale={scale} rotation={[0.2, 0.5, 0.1]} castShadow receiveShadow>
      <dodecahedronGeometry args={[0.7, 0]} />
      <meshStandardMaterial color="#686b59" roughness={1} />
    </mesh>
  );
}

function FirePit() {
  const flame = useRef();
  useFrame(({ clock }) => {
    if (flame.current) {
      flame.current.scale.y = 0.82 + Math.sin(clock.elapsedTime * 8) * 0.16;
      flame.current.rotation.y = clock.elapsedTime * 0.7;
    }
  });
  return (
    <group position={[-5.8, 0, -4.3]}>
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.65, 0.75, 0.24, 10]} />
        <meshStandardMaterial color="#575348" roughness={1} />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((stone) => (
        <mesh key={stone} position={[Math.cos(stone) * 0.56, 0.2, Math.sin(stone) * 0.56]}>
          <dodecahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial color="#777363" roughness={1} />
        </mesh>
      ))}
      <mesh ref={flame} position={[0, 0.65, 0]}>
        <coneGeometry args={[0.28, 0.95, 7]} />
        <meshBasicMaterial color="#e98d37" />
      </mesh>
      <pointLight position={[0, 0.9, 0]} color="#ff9d45" intensity={1.1} distance={5} />
    </group>
  );
}

function WaterSurface() {
  const water = useRef();
  useFrame(({ clock }) => {
    if (water.current) water.current.position.x = 13 + Math.sin(clock.elapsedTime * 0.55) * 0.035;
  });
  return (
    <mesh ref={water} rotation={[-Math.PI / 2, 0, -0.12]} position={[13, -0.04, -8]}>
      <planeGeometry args={[7, 46, 1, 18]} />
      <meshStandardMaterial color="#477d83" roughness={0.22} metalness={0.12} />
    </mesh>
  );
}

export default function GameWorld() {
  const trees = useMemo(() => {
    const items = [];
    for (let x = -26; x <= 26; x += 5.2) {
      for (let z = -28; z <= 18; z += 5.8) {
        const nearVillage = x > -14 && x < 1 && z > -16 && z < 1;
        const nearPath = Math.abs(x - (z * 0.22)) < 3.2;
        const nearRiver = x > 8 && x < 18;
        if (!nearVillage && !nearPath && !nearRiver) {
          const seed = Math.abs(Math.sin(x * 12.7 + z * 4.3));
          items.push({
            position: [x + seed * 1.5, 0, z],
            scale: 0.78 + seed * 0.48,
            variant: Math.floor(seed * 4),
          });
        }
      }
    }
    return items;
  }, []);

  const ferns = useMemo(() => {
    const items = [];
    for (let i = 0; i < 58; i += 1) {
      const angle = i * 2.399;
      const radius = 4.8 + (i % 7) * 1.35;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius - 2;
      if (x > -14 && x < 1 && z > -16 && z < 1) continue;
      if (Math.abs(x - z * 0.22) < 2.8 || (x > 8 && x < 18)) continue;
      items.push({ position: [x, 0, z], scale: 0.55 + (i % 4) * 0.18 });
    }
    return items;
  }, []);

  return (
    <>
      <color attach="background" args={['#9aa995']} />
      <fog attach="fog" args={['#71836d', 24, 76]} />
      <Sky sunPosition={[80, 28, 35]} turbidity={8} rayleigh={1.8} />
      <ambientLight intensity={0.72} color="#d9e1c8" />
      <directionalLight position={[-18, 28, 12]} intensity={2.1} color="#ffe0a6" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#526b43" roughness={1} />
      </mesh>

      <WaterSurface />
      <mesh position={[9.6, 0.05, -7]} rotation={[0, 0, 0.15]}>
        <boxGeometry args={[1.1, 0.18, 8]} />
        <meshStandardMaterial color="#89785a" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0.18]} position={[-1.4, -0.015, -7]}>
        <planeGeometry args={[4.2, 27]} />
        <meshStandardMaterial color="#9a7951" roughness={1} />
      </mesh>

      <Hut position={[-7, 0, -8]} rotation={0.12} />
      <Hut position={[-12, 0, -12]} rotation={-0.3} wall="#76533d" roof="#3e3328" />
      <Hut position={[-3, 0, -13]} rotation={0.4} wall="#957052" roof="#59402f" />
      <Hut position={[-10, 0, -3]} rotation={0.8} />
      <FirePit />

      <Villager position={[-7, 0, -5.2]} tunic="#b18450" skirt="#4b6245" rotation={Math.PI} role="elder" />
      <Villager position={[-12, 0, -9.8]} tunic="#8e5d43" skirt="#394c3a" rotation={0.3} role="artisan" />

      {trees.map((tree, index) => <Tree key={index} {...tree} />)}
      {ferns.map((fern, index) => <Fern key={index} {...fern} tint={index % 2 ? '#466b3d' : '#587a49'} />)}
      <Rock position={[5, 0.35, -5]} scale={[1.4, 0.8, 1]} />
      <Rock position={[7, 0.25, -8]} scale={[0.8, 0.6, 0.9]} />
      <Rock position={[-4, 0.25, 5]} scale={[1, 0.6, 1.2]} />

      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.1, 32]} />
        <meshBasicMaterial color="#d6b77a" transparent opacity={0.18} />
      </mesh>
    </>
  );
}
