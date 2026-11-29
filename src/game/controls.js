export const pressedKeys = Object.create(null);

export function setVirtualKey(key, pressed) {
  pressedKeys[key] = pressed;
}
