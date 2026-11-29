import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { pressedKeys } from './controls.js';

export default function Player() {
  const player = useRef();
  const leftLeg = useRef();
  const rightLeg = useRef();
  const leftArm = useRef();
  const rightArm = useRef();
  const velocity = useRef({ x: 0, z: 0 });
  const moving = useRef(false);

  useEffect(() => {
    const down = (event) => {
      const key = event.key.toLowerCase();
      if (['z', 'q', 's', 'd', 'w', 'a', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
        event.preventDefault();
        pressedKeys[key] = true;
      }
    };
    const up = (event) => { pressedKeys[event.key.toLowerCase()] = false; };
    const clear = () => Object.keys(pressedKeys).forEach((key) => { pressedKeys[key] = false; });
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', clear);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', clear);
      clear();
    };
  }, []);

  useFrame(({ camera }, delta) => {
    if (!player.current) return;
    const forward = pressedKeys.z || pressedKeys.w || pressedKeys.arrowup;
    const backward = pressedKeys.s || pressedKeys.arrowdown;
    const left = pressedKeys.q || pressedKeys.a || pressedKeys.arrowleft;
    const right = pressedKeys.d || pressedKeys.arrowright;
    let x = (right ? 1 : 0) - (left ? 1 : 0);
    let z = (backward ? 1 : 0) - (forward ? 1 : 0);
    const length = Math.hypot(x, z);
    moving.current = length > 0;
    if (length > 0) {
      x /= length;
      z /= length;
      const speed = 5.2;
      player.current.position.x += x * speed * delta;
      player.current.position.z += z * speed * delta;
      player.current.position.x = Math.max(-23, Math.min(23, player.current.position.x));
      player.current.position.z = Math.max(-25, Math.min(20, player.current.position.z));
      player.current.rotation.y = Math.atan2(x, z);
    }

    const swing = moving.current ? Math.sin(performance.now() * 0.012) * 0.58 : 0;
    if (leftLeg.current) leftLeg.current.rotation.x = swing;
    if (rightLeg.current) rightLeg.current.rotation.x = -swing;
    if (leftArm.current) leftArm.current.rotation.x = -swing * 0.65;
    if (rightArm.current) rightArm.current.rotation.x = swing * 0.65;

    const target = [
      player.current.position.x,
      player.current.position.y + 5.4,
      player.current.position.z + 8.8,
    ];
    camera.position.lerp(
      { x: target[0], y: target[1], z: target[2] },
      1 - Math.exp(-4.5 * delta),
    );
    camera.lookAt(player.current.position.x, 1.1, player.current.position.z);
  });

  return (
    <group ref={player} position={[0, 0, 5]}>
      {/* Silhouette provisoire du héros : tenue de voyage et étoffe ocre. */}
      <mesh position={[0, 1.08, 0]} castShadow>
        <capsuleGeometry args={[0.34, 0.78, 5, 10]} />
        <meshStandardMaterial color="#70432f" roughness={0.92} />
      </mesh>
      <mesh position={[0, 1.95, 0]} castShadow>
        <sphereGeometry args={[0.28, 16, 12]} />
        <meshStandardMaterial color="#754b35" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.52, 0.02]} castShadow>
        <boxGeometry args={[0.7, 0.16, 0.42]} />
        <meshStandardMaterial color="#c18b43" roughness={0.95} />
      </mesh>
      <mesh position={[0, 2.22, 0]} castShadow>
        <sphereGeometry args={[0.29, 12, 8]} />
        <meshStandardMaterial color="#201b17" roughness={1} />
      </mesh>
      <group ref={leftArm} position={[-0.43, 1.48, 0]}>
        <mesh position={[0, -0.32, 0]} castShadow>
          <capsuleGeometry args={[0.12, 0.48, 4, 8]} />
          <meshStandardMaterial color="#754b35" />
        </mesh>
      </group>
      <group ref={rightArm} position={[0.43, 1.48, 0]}>
        <mesh position={[0, -0.32, 0]} castShadow>
          <capsuleGeometry args={[0.12, 0.48, 4, 8]} />
          <meshStandardMaterial color="#754b35" />
        </mesh>
      </group>
      <group ref={leftLeg} position={[-0.18, 0.55, 0]}>
        <mesh position={[0, -0.24, 0]} castShadow>
          <capsuleGeometry args={[0.14, 0.5, 4, 8]} />
          <meshStandardMaterial color="#342d27" />
        </mesh>
      </group>
      <group ref={rightLeg} position={[0.18, 0.55, 0]}>
        <mesh position={[0, -0.24, 0]} castShadow>
          <capsuleGeometry args={[0.14, 0.5, 4, 8]} />
          <meshStandardMaterial color="#342d27" />
        </mesh>
      </group>
    </group>
  );
}
