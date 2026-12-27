// Footsteps. The rhythm runs on the distance walked, never on a clock, so standing still is still.
// One step is one half turn of `phase`: the head is lowest as a heel lands, then rises slowly and
// drops faster, and leans over the foot that carries the weight, left and then right.
//
// Each heel strike sends a `footstep` event on window, for sound or vibration later:
//   addEventListener('footstep', (e) => play(e.detail.foot, e.detail.strength));   // 'left' | 'right', 0..1
const STRIDE = 0.75;          // metres in one step
const CADENCE = 2.6;          // steps a second at most: faster than this takes longer steps, it does not shake
const UP = 0.032, SIDE = 0.018, ROLL = 0.005, DIP = 0.003;      // metres and radians, each way
const SETTLE = 0.22;          // seconds to come to rest

export function makeGait({ off = false } = {}) {
  let phase = 0, amp = 0, x = 0, y = 0, roll = 0, pitch = 0;
  return {
    // dist: metres moved since the last frame. still: come to rest whatever the distance.
    // stride: metres in one step, shorter for careful feet.
    // most: an upper limit for the strength, to reach the end of a walk exactly at rest.
    step(dist, dt, { still = false, most = 1, stride = STRIDE } = {}) {
      if (off || !(dt > 0)) return;
      const d = Math.abs(dist), v = d / dt;
      const k = Math.min(1, Math.max(0, (v - 0.1) / 0.7));
      amp = Math.min(most, amp + ((still ? 0 : k * k * (3 - 2 * k)) - amp) * (1 - Math.exp(-dt / SETTLE)));
      if (amp < 1e-4) amp = 0;
      const before = Math.floor(phase / Math.PI);
      phase += (d / Math.max(stride, v / CADENCE)) * Math.PI;
      const steps = Math.floor(phase / Math.PI);
      if (steps !== before && amp > 0.15) {
        dispatchEvent(new CustomEvent('footstep', { detail: { foot: steps % 2 ? 'left' : 'right', strength: amp } }));
      }
      const s = Math.sin(phase);
      const lift = Math.hypot(Math.sin(phase - 0.3 * s * s), 0.12);    // |sin|, crest late, the lowest point rounded
      y = (lift - 0.62) * 2 * UP * amp;
      x = s * SIDE * amp;
      roll = -s * ROLL * amp;
      pitch = -(1 - Math.min(1, lift)) * DIP * amp;
    },
    // before the camera is aimed: aiming at the same far point keeps the pictures steady
    shift(camera, side) { camera.position.addScaledVector(side, x); camera.position.y += y; },
    // after it is aimed
    tilt(camera) { if (amp) { camera.rotateX(pitch); camera.rotateZ(roll); } },
    // carry on in step with a walk that began on another page
    follow(walk) { if (!off && walk) ({ phase, amp } = walk); },
    get now() { return { x, y, roll, pitch, amp, phase }; },
  };
}
