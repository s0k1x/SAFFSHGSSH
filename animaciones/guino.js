// Guiña un ojo
export default {
  id: 'guino', e: '😉', label: 'Guiño', arms: false, dur: 1.6, cat: 'Emociones',
  fn(t, k, A) {
    const { rot, morph, env } = A;
    const L = 'L', R = 'R';
    const e = env(t - 0.3, 0.8, 0.12, 0.2);
    morph('blinkR', e * k); morph('smile', 0.9 * k);
    rot('Head', 0.04, 0, -0.14, k);
  }
};
