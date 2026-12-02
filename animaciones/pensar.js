// Mano en la barbilla, mirando arriba
export default {
  id: 'pensar', e: '🤔', label: 'Pensar', dur: 3.6, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, finger, fingers, rot, morph, seg } = A;
    const L = 'L', R = 'R';
    arm(R, { down: 1.25, fwd: 0.99, bend: 2.4, palm: -0.4, hand: -0.3, twist: 0.15 }, k);
    arm(L, { down: 1.25, fwd: 0.45, bend: 1.55, twist: 0.3 }, k);
    fingers(R, 0.6, k);
    const tap = Math.max(0, Math.sin(t * 6)) * seg(t, 1.2, 1.6) * (1 - seg(t, 2.8, 3.1));
    finger(R, 'Index', 0.6 - tap * 0.5, k);
    rot('Head', -0.12, 0.25, 0.15, k);
    rot('L_Eye', -0.25, 0.25, 0, k); rot('R_Eye', -0.25, 0.25, 0, k);
    morph('browIn', 0.7 * k); morph('pucker', 0.35 * k);
  }
};
