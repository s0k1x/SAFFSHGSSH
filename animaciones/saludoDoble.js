// Saluda con las dos manos
export default {
  id: 'saludoDoble', e: '🙌', label: 'Saludo doble', dur: 2.6, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, SIDE, env } = A;
    const w = Math.sin(t * 11) * env(t, 2.6, 0.6, 0.6);
    for (const s of ['L', 'R']) {
      arm(s, { down: -0.05, bendUp: 1.75, palm: -1.25, fwd: 0.39, bend: 0.18, twist: 0.15 }, k);
      rot(s + '_Forearm', 0, 0, SIDE(s) * w * 0.3 * (s === 'L' ? -1 : 1), k);
      fingers(s, -0.1, k);
    }
    rot('Head', 0.03, 0, Math.sin(t * 3) * 0.08, k);
    morph('smile', 1 * k); morph('browUp', 0.4 * k);
  }
};
