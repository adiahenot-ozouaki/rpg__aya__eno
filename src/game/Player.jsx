import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { pressedKeys } from './controls.js';

const VILLAGERS = [
  { id: 'elder', x: -7, z: -5.2 },
  { id: 'artisan', x: -12, z: -9.8 },
];

export default function Player({ onNearbyChange, onInteract }) {
  const player = useRef();
  const leftLeg = useRef();
  const rightLeg = useRef();
  const leftArm = useRef();
  const rightArm = useRef();
  const cameraYaw = useRef(0);
  const cameraPitch = useRef(0);
  const dragging = useRef(false);
  const previousNearby = useRef(null);
  const interactWasDown = useRef(false);

  useEffect(() => {
    const down = (event) => {
      const key = event.key.toLowerCase();
      if (['z', 'q', 's', 'd', 'w', 'a', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'e'].includes(key)) {
        event.preventDefault();
        pressedKeys[key] = true;
      }
    };
    const up = (event) => { pressedKeys[event.key.toLowerCase()] = false; };
    const clear = () => {
      Object.keys(pressedKeys).forEach((key) => { pressedKeys[key] = false; });
      dragging.current = false;
    };
    const pointerDown = (event) => {
      if (event.pointerType === 'mouse' && event.button === 0 && event.target?.tagName === 'CANVAS') {
        dragging.current = true;
      }
    };
    const pointerUp = () => { dragging.current = false; };
    const pointerMove = (event) => {
      if (!dragging.current) return;
      cameraYaw.current -= event.movementX * 0.004;
      cameraPitch.current = Math.max(-0.22, Math.min(0.42, cameraPitch.current + event.movementY * 0.003));
    };

    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', clear);
    window.addEventListener('pointerdown', pointerDown);
    window.addEventListener('pointerup', pointerUp);
    window.addEventListener('pointermove', pointerMove);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', clear);
      window.removeEventListener('pointerdown', pointerDown);
      window.removeEventListener('pointerup', pointerUp);
      window.removeEventListener('pointermove', pointerMove);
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
    const isMoving = length > 0;

    if (isMoving) {
      x /= length;
      z /= length;
      const yaw = cameraYaw.current;
      const worldX = x * Math.cos(yaw) + z * Math.sin(yaw);
      const worldZ = -x * Math.sin(yaw) + z * Math.cos(yaw);
      const speed = 5.2;
      player.current.position.x += worldX * speed * delta;
      player.current.position.z += worldZ * speed * delta;
      player.current.position.x = Math.max(-23, Math.min(23, player.current.position.x));
      player.current.position.z = Math.max(-25, Math.min(20, player.current.position.z));
      player.current.rotation.y = Math.atan2(worldX, worldZ);
    }

    const px = player.current.position.x;
    const pz = player.current.position.z;
    let closest = null;
    let closestDistance = 2.8;
    for (const villager of VILLAGERS) {
      const distance = Math.hypot(px - villager.x, pz - villager.z);
      if (distance < closestDistance) {
        closest = villager.id;
        closestDistance = distance;
      }
    }
    if (closest !== previousNearby.current) {
      previousNearby.current = closest;
      onNearbyChange?.(closest);
    }

    const interactDown = Boolean(pressedKeys.e);
    if (interactDown && !interactWasDown.current && closest) onInteract?.();
    interactWasDown.current = interactDown;

    const swing = isMoving ? Math.sin(performance.now() * 0.012) * 0.58 : 0;
    if (leftLeg.current) leftLeg.current.rotation.x = swing;
    if (rightLeg.current) rightLeg.current.rotation.x = -swing;
    if (leftArm.current) leftArm.current.rotation.x = -swing * 0.65;
    if (rightArm.current) rightArm.current.rotation.x = swing * 0.65;

    const yaw = cameraYaw.current;
    const pitch = cameraPitch.current;
    const distance = 8.8;
    const target = {
      x: px + Math.sin(yaw) * distance,
      y: player.current.position.y + 5.4 + pitch * 5,
      z: pz + Math.cos(yaw) * distance,
    };
    camera.position.lerp(target, 1 - Math.exp(-4.5 * delta));
    camera.lookAt(px, 1.1, pz);
  });

  return (
    <group ref={player} position={[0, 0, 5]}>
      {/* Costume de voyage provisoire : étoffe, ceinture et parures fictionnelles. */}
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
      <mesh position={[0, 1.47, 0.24]} castShadow>
        <boxGeometry args={[0.46, 0.13, 0.035]} />
        <meshStandardMaterial color="#d6b878" roughness={0.8} />
      </mesh>
      <group ref={leftArm} position={[-0.43, 1.48, 0]}>
        <mesh position={[0, -0.32, 0]} castShadow>
          <capsuleGeometry args={[0.12, 0.48, 4, 8]} />
          <meshStandardMaterial color="#754b35" />
        </mesh>
        <mesh position={[0, -0.54, 0.02]}>
          <sphereGeometry args={[0.13, 10, 8]} />
          <meshStandardMaterial color="#c18b43" />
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
