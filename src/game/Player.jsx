import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { pressedKeys } from './controls.js';

const VILLAGERS = [
  { id: 'elder', x: -7, z: -5.2 },
  { id: 'artisan', x: -12, z: -9.8 },
];

const Skin = '#754b35';
const DarkHair = '#201914';

function Material({ color, roughness = 0.88, metalness = 0 }) {
  return <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />;
}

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
      if (event.pointerType === 'mouse' && event.button === 0 && event.target?.tagName === 'CANVAS') dragging.current = true;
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
    camera.position.lerp({
      x: px + Math.sin(yaw) * distance,
      y: player.current.position.y + 5.4 + pitch * 5,
      z: pz + Math.cos(yaw) * distance,
    }, 1 - Math.exp(-4.5 * delta));
    camera.lookAt(px, 1.1, pz);
  });

  return (
    <group ref={player} position={[0, 0, 5]}>
      {/* Aventurier original : vêtements de voyage fictifs, sans insigne rituel. */}
      <mesh position={[0, 1.38, 0]} castShadow>
        <capsuleGeometry args={[0.34, 0.68, 7, 14]} />
        <Material color="#87583d" />
      </mesh>
      <mesh position={[0, 1.48, 0.015]} castShadow>
        <boxGeometry args={[0.72, 0.62, 0.48]} />
        <Material color="#8b5738" />
      </mesh>
      <mesh position={[0, 1.08, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.39, 0.34, 12]} />
        <Material color="#354b3b" />
      </mesh>
      <mesh position={[0, 1.22, 0.015]} castShadow>
        <torusGeometry args={[0.355, 0.055, 8, 20]} />
        <Material color="#c49a55" metalness={0.18} />
      </mesh>
      <mesh position={[0, 1.52, 0.255]} castShadow>
        <boxGeometry args={[0.19, 0.58, 0.035]} />
        <Material color="#c49a55" />
      </mesh>
      <mesh position={[0, 1.91, 0]} castShadow>
        <sphereGeometry args={[0.285, 20, 16]} />
        <Material color={Skin} />
      </mesh>
      {/* Coiffure courte et profilée */}
      <mesh position={[0, 2.075, -0.025]} castShadow>
        <sphereGeometry args={[0.29, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
        <Material color={DarkHair} />
      </mesh>
      <mesh position={[0, 1.88, 0.263]} castShadow>
        <boxGeometry args={[0.13, 0.045, 0.025]} />
        <Material color="#241b16" />
      </mesh>
      <mesh position={[-0.105, 1.96, 0.255]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <Material color="#17120f" />
      </mesh>
      <mesh position={[0.105, 1.96, 0.255]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <Material color="#17120f" />
      </mesh>
      <mesh position={[0, 1.84, 0.276]}>
        <capsuleGeometry args={[0.018, 0.07, 3, 6]} />
        <Material color="#3d241b" />
      </mesh>
      {/* Épaulières et sac de route */}
      <mesh position={[0, 1.72, -0.29]} rotation={[0.12, 0, 0]}>
        <boxGeometry args={[0.44, 0.48, 0.22]} />
        <Material color="#493b2b" />
      </mesh>
      <mesh position={[-0.31, 1.73, 0]} rotation={[0, 0, -0.16]} castShadow>
        <sphereGeometry args={[0.19, 12, 10]} />
        <Material color="#bd8950" />
      </mesh>
      <mesh position={[0.31, 1.73, 0]} rotation={[0, 0, 0.16]} castShadow>
        <sphereGeometry args={[0.19, 12, 10]} />
        <Material color="#bd8950" />
      </mesh>
      <group ref={leftArm} position={[-0.43, 1.62, 0]}>
        <mesh position={[0, -0.25, 0]} rotation={[0, 0, -0.12]} castShadow>
          <capsuleGeometry args={[0.115, 0.39, 5, 10]} />
          <Material color={Skin} />
        </mesh>
        <mesh position={[0, -0.55, 0.015]} castShadow>
          <sphereGeometry args={[0.105, 10, 8]} />
          <Material color={Skin} />
        </mesh>
        <mesh position={[0, -0.08, 0]}>
          <torusGeometry args={[0.12, 0.025, 6, 12]} />
          <Material color="#c49a55" />
        </mesh>
      </group>
      <group ref={rightArm} position={[0.43, 1.62, 0]}>
        <mesh position={[0, -0.25, 0]} rotation={[0, 0, 0.12]} castShadow>
          <capsuleGeometry args={[0.115, 0.39, 5, 10]} />
          <Material color={Skin} />
        </mesh>
        <mesh position={[0, -0.55, 0.015]} castShadow>
          <sphereGeometry args={[0.105, 10, 8]} />
          <Material color={Skin} />
        </mesh>
      </group>
      <group ref={leftLeg} position={[-0.18, 0.66, 0]}>
        <mesh position={[0, -0.25, 0]} castShadow>
          <capsuleGeometry args={[0.145, 0.53, 5, 10]} />
          <Material color="#463b30" />
        </mesh>
        <mesh position={[0, -0.57, 0.09]} castShadow>
          <boxGeometry args={[0.28, 0.16, 0.42]} />
          <Material color="#29251f" />
        </mesh>
      </group>
      <group ref={rightLeg} position={[0.18, 0.66, 0]}>
        <mesh position={[0, -0.25, 0]} castShadow>
          <capsuleGeometry args={[0.145, 0.53, 5, 10]} />
          <Material color="#463b30" />
        </mesh>
        <mesh position={[0, -0.57, 0.09]} castShadow>
          <boxGeometry args={[0.28, 0.16, 0.42]} />
          <Material color="#29251f" />
        </mesh>
      </group>
    </group>
  );
}
