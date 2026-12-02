// Niega con la cabeza (no)
export default {
  id: 'negar', e: '🙅', label: 'No', arms: false, dur: 1.8, cat: 'Gestos',
  fn(t, k, A) {
    const { rot, morph, env } = A;
    const L = 'L', R = 'R';
    rot('Head', 0.03, Math.sin(t * 10) * 0.28, 0, k * env(t, 1.8, 0.2, 0.4));
    morph('browIn', 0.6 * k);
  }
};
