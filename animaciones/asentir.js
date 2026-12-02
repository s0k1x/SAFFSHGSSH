// Asiente con la cabeza (sí)
export default {
  id: 'asentir', e: '🙂', label: 'Sí', arms: false, dur: 1.8, cat: 'Gestos',
  fn(t, k, A) {
    const { rot, morph, env } = A;
    const L = 'L', R = 'R';
    rot('Head', Math.sin(t * 9) * 0.16 + 0.05, 0, 0, k * env(t, 1.8, 0.2, 0.4));
    morph('smile', 0.5 * k);
  }
};
