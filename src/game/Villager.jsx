import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function Villager({ position, tunic = '#a76f43', skirt = '#3f5841', rotation = 0 }) {
  const body = useRef();
  const head = useRef();
  const arm = useRef();

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (body.current) body.current.position.y = 1.02 + Math.sin(t * 1.4 + position[0]) * 0.025;
    if (head.current) head.current.rotation.y = Math.sin(t * 0.55 + position[2]) * 0.16;
    if (arm.current) arm.current.rotation.x = Math.sin(t * 0.8 + position[0]) * 0.08;
  });

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <group ref={body}>
        <mesh position={[0, 1.04, 0]} castShadow>
          <capsuleGeometry args={[0.3, 0.65, 5, 10]} />
          <meshStandardMaterial color={tunic} roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.55, 0]} castShadow>
          <cylinderGeometry args={[0.27, 0.38, 0.55, 9]} />
          <meshStandardMaterial color={skirt} roughness={1} />
        </mesh>
        <group ref={head} position={[0, 1.78, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.25, 16, 12]} />
            <meshStandardMaterial color="#754b35" roughness={0.92} />
          </mesh>
          <mesh position={[0, 0.16, -0.015]} castShadow>
            <sphereGeometry args={[0.255, 12, 8]} />
            <meshStandardMaterial color="#211b17" roughness={1} />
          </mesh>
          <mesh position={[0, -0.03, 0.22]}>
            <sphereGeometry args={[0.025, 8, 6]} />
            <meshStandardMaterial color="#17130f" />
          </mesh>
        </group>
        <group ref={arm} position={[-0.37, 1.36, 0]}>
          <mesh position={[0, -0.29, 0]} rotation={[0, 0, -0.12]} castShadow>
            <capsuleGeometry args={[0.105, 0.42, 4, 8]} />
            <meshStandardMaterial color="#754b35" />
          </mesh>
        </group>
        <mesh position={[0.37, 1.05, 0]} rotation={[0, 0, -0.08]} castShadow>
          <capsuleGeometry args={[0.105, 0.43, 4, 8]} />
          <meshStandardMaterial color="#754b35" />
        </mesh>
        <mesh position={[-0.13, 0.15, 0.02]} castShadow>
          <cylinderGeometry args={[0.11, 0.12, 0.3, 8]} />
          <meshStandardMaterial color="#332b24" />
        </mesh>
        <mesh position={[0.13, 0.15, 0.02]} castShadow>
          <cylinderGeometry args={[0.11, 0.12, 0.3, 8]} />
          <meshStandardMaterial color="#332b24" />
        </mesh>
      </group>
    </group>
  );
}
