import { useMemo } from 'react';
import { Sky } from '@react-three/drei';

function Tree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 2.1, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.22, 0.42, 4.2, 8]} />
        <meshStandardMaterial color="#493323" roughness={1} />
      </mesh>
      <mesh position={[0, 4.15, 0]} castShadow>
        <sphereGeometry args={[1.75, 10, 9]} />
        <meshStandardMaterial color="#234c35" roughness={0.96} />
      </mesh>
      <mesh position={[-0.8, 3.75, 0.25]} castShadow>
        <sphereGeometry args={[1.1, 9, 8]} />
        <meshStandardMaterial color="#315c3a" roughness={1} />
      </mesh>
      <mesh position={[0.75, 3.9, -0.25]} castShadow>
        <sphereGeometry args={[1.2, 9, 8]} />
        <meshStandardMaterial color="#1e422f" roughness={1} />
      </mesh>
    </group>
  );
}

function Hut({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.45, 1.55, 2.1, 8]} />
        <meshStandardMaterial color="#876044" roughness={1} />
      </mesh>
      <mesh position={[0, 2.45, 0]} rotation={[0, Math.PI / 8, 0]} castShadow>
        <coneGeometry args={[1.95, 1.35, 8]} />
        <meshStandardMaterial color="#493628" roughness={1} />
      </mesh>
      <mesh position={[0, 0.75, 1.53]}>
        <boxGeometry args={[0.62, 1.35, 0.08]} />
        <meshStandardMaterial color="#241d17" />
      </mesh>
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

export default function GameWorld() {
  const trees = useMemo(() => {
    const items = [];
    for (let x = -26; x <= 26; x += 5.2) {
      for (let z = -28; z <= 18; z += 5.8) {
        const nearVillage = x > -13 && x < 10 && z > -15 && z < 1;
        const nearPath = Math.abs(x - (z * 0.22)) < 3.2;
        if (!nearVillage && !nearPath) {
          const seed = Math.abs(Math.sin(x * 12.7 + z * 4.3));
          items.push({ position: [x + seed * 1.5, 0, z], scale: 0.78 + seed * 0.48 });
        }
      }
    }
    return items;
  }, []);

  return (
    <>
      <color attach="background" args={['#9aa995']} />
      <fog attach="fog" args={['#71836d', 24, 76]} />
      <Sky sunPosition={[80, 28, 35]} turbidity={8} rayleigh={1.8} />
      <ambientLight intensity={0.72} color="#d9e1c8" />
      <directionalLight
        position={[-18, 28, 12]}
        intensity={2.1}
        color="#ffe0a6"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#526b43" roughness={1} />
      </mesh>

      {/* Une rivière peu profonde traverse la clairière. */}
      <mesh rotation={[-Math.PI / 2, 0, -0.12]} position={[13, -0.04, -8]}>
        <planeGeometry args={[7, 46]} />
        <meshStandardMaterial color="#477d83" roughness={0.22} metalness={0.12} />
      </mesh>
      <mesh position={[9.6, 0.05, -7]} rotation={[0, 0, 0.15]}>
        <boxGeometry args={[1.1, 0.18, 8]} />
        <meshStandardMaterial color="#89785a" roughness={1} />
      </mesh>

      {/* Sentier de terre menant au village. */}
      <mesh rotation={[-Math.PI / 2, 0, 0.18]} position={[-1.4, -0.015, -7]}>
        <planeGeometry args={[4.2, 27]} />
        <meshStandardMaterial color="#9a7951" roughness={1} />
      </mesh>

      <Hut position={[-7, 0, -8]} rotation={0.12} />
      <Hut position={[-12, 0, -12]} rotation={-0.3} />
      <Hut position={[-3, 0, -13]} rotation={0.4} />
      <Hut position={[-10, 0, -3]} rotation={0.8} />

      {trees.map((tree, index) => (
        <Tree key={index} position={tree.position} scale={tree.scale} />
      ))}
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
