// Aplaude
export default {
  id: 'aplaudir', e: '👏', label: 'Aplaudir', dur: 2.6, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, env } = A;
    const L = 'L', R = 'R';
    const c = Math.abs(Math.sin(t * 9)) * env(t, 2.6, 0.5, 0.5);
    for (const s of [L, R]) {
      arm(s, { down: 1.2, fwd: 0.95, twist: -0.42 + c * 0.2, bend: 1.3, palm: -1.1 }, k);
      fingers(s, 0.05, k);
    }
    morph('smile', 0.95 * k); morph('squint', 0.3 * k);
    rot('Head', 0.05 + c * 0.03, 0, 0, k);
  }
};
