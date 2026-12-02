// Mira a un lado y a otro
export default {
  id: 'mirar', e: '👀', label: 'Mirar', arms: false, dur: 4.0, cat: 'Gestos',
  fn(t, k, A) {
    const { rot } = A;
    const L = 'L', R = 'R';
    const y = Math.sin(t / 4 * Math.PI * 2) * 0.7;
    rot('Head', 0.02, y * 0.55, 0, k); rot('NeckTwist01', 0, y * 0.3, 0, k);
    rot('L_Eye', 0, y * 0.4, 0, k); rot('R_Eye', 0, y * 0.4, 0, k);
    rot('Spine02', 0, y * 0.15, 0, k);
  }
};
