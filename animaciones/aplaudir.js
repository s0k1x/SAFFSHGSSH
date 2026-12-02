// Aplaude
export default {
  id: 'aplaudir', e: '👏', label: 'Aplaudir', dur: 2.6, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, env, ik, SIDE } = A;
    const c = Math.abs(Math.sin(t * 9)) * env(t, 2.6, 0.5, 0.5);
    const sep = 0.018 + c * 0.11;   // separación de las manos: chocan en cada palmada
    for (const s of ['L', 'R']) {
      arm(s, { palm: -1.4, hand: 0 }, k);
      fingers(s, 0.05, k);
      ik(s, 'delante', [SIDE(s) * sep, 0.05, -0.05], k, [SIDE(s) * 1, -0.8, -0.2]);
    }
    morph('smile', 0.95 * k); morph('squint', 0.3 * k);
    rot('Head', 0.05 + c * 0.03, 0, 0, k);
  }
};
