import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function Mat({ color, roughness = 0.9 }) {
  return <meshStandardMaterial color={color} roughness={roughness} />;
}

export default function Villager({
  position,
  tunic = '#a76f43',
  skirt = '#3f5841',
  rotation = 0,
  role = 'resident',
}) {
  const body = useRef();
  const head = useRef();
  const leftArm = useRef();
  const rightArm = useRef();
  const skin = '#754b35';
  const hair = role === 'elder' ? '#4b4033' : '#211a16';

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (body.current) body.current.position.y = 1 + Math.sin(t * 1.25 + position[0]) * 0.018;
    if (head.current) head.current.rotation.y = Math.sin(t * 0.42 + position[2]) * 0.12;
    if (leftArm.current) leftArm.current.rotation.x = Math.sin(t * 0.72 + position[0]) * 0.045;
    if (rightArm.current) rightArm.current.rotation.x = Math.sin(t * 0.72 + position[0] + 1.4) * 0.04;
  });

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <group ref={body}>
        {/* Silhouette habillée en couches, avec palette propre à chaque habitant. */}
        <mesh position={[0, 1.04, 0]} castShadow>
          <capsuleGeometry args={[0.29, 0.62, 7, 14]} />
          <Mat color={tunic} />
        </mesh>
        <mesh position={[0, 0.58, 0]} castShadow>
          <cylinderGeometry args={[0.29, 0.38, 0.55, 12]} />
          <Mat color={skirt} />
        </mesh>
        <mesh position={[0, 0.87, 0.012]}>
          <torusGeometry args={[0.34, 0.045, 7, 18]} />
          <Mat color="#bd965d" />
        </mesh>
        <mesh position={[0, 1.78, 0]} castShadow>
          <sphereGeometry args={[0.245, 18, 14]} />
          <Mat color={skin} />
        </mesh>
        <group ref={head} position={[0, 1.78, 0]}>
          <mesh position={[0, 0.13, -0.015]} castShadow>
            <sphereGeometry args={[role === 'elder' ? 0.25 : 0.248, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
            <Mat color={hair} />
          </mesh>
          <mesh position={[0, -0.01, 0.225]}>
            <sphereGeometry args={[0.022, 8, 8]} />
            <Mat color="#17120f" />
          </mesh>
          <mesh position={[-0.085, 0.055, 0.215]}>
            <sphereGeometry args={[0.018, 8, 8]} />
            <Mat color="#17120f" />
          </mesh>
          <mesh position={[0.085, 0.055, 0.215]}>
            <sphereGeometry args={[0.018, 8, 8]} />
            <Mat color="#17120f" />
          </mesh>
          {role === 'elder' && (
            <mesh position={[0, -0.105, 0.235]}>
              <capsuleGeometry args={[0.035, 0.13, 4, 7]} />
              <Mat color="#c0aa8a" />
            </mesh>
          )}
        </group>
        <group ref={leftArm} position={[-0.36, 1.34, 0]}>
          <mesh position={[0, -0.27, 0]} rotation={[0, 0, -0.12]} castShadow>
            <capsuleGeometry args={[0.105, 0.4, 5, 9]} />
            <Mat color={skin} />
          </mesh>
          <mesh position={[0, -0.51, 0]}>
            <sphereGeometry args={[0.09, 9, 8]} />
            <Mat color={skin} />
          </mesh>
        </group>
        <group ref={rightArm} position={[0.36, 1.34, 0]}>
          <mesh position={[0, -0.27, 0]} rotation={[0, 0, 0.12]} castShadow>
            <capsuleGeometry args={[0.105, 0.4, 5, 9]} />
            <Mat color={skin} />
          </mesh>
          <mesh position={[0, -0.51, 0]}>
            <sphereGeometry args={[0.09, 9, 8]} />
            <Mat color={skin} />
          </mesh>
        </group>
        {[-0.13, 0.13].map((x) => (
          <group key={x} position={[x, 0.24, 0]}>
            <mesh position={[0, -0.12, 0]} castShadow>
              <capsuleGeometry args={[0.105, 0.26, 4, 8]} />
              <Mat color="#342b24" />
            </mesh>
            <mesh position={[0, -0.29, 0.07]} castShadow>
              <boxGeometry args={[0.21, 0.13, 0.3]} />
              <Mat color="#29231e" />
            </mesh>
          </group>
        ))}
        {role === 'artisan' && (
          <mesh position={[0.28, 0.98, 0.16]} rotation={[0, 0, -0.25]} castShadow>
            <boxGeometry args={[0.16, 0.42, 0.12]} />
            <Mat color="#6a4930" />
          </mesh>
        )}
      </group>
    </group>
  );
}
