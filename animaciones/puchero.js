// Hace un puchero
export default {
  id: 'puchero', e: '🥺', label: 'Puchero', arms: false, dur: 2.4, cat: 'Emociones',
  fn(t, k, A) {
    const { rot, morph } = A;
    rot('Head', 0.12, 0, 0.08, k);
    rot('L_Eye', -0.15, 0, 0, k); rot('R_Eye', -0.15, 0, 0, k);
    morph('pucker', 0.75 * k); morph('browIn', 1 * k);
  }
};
