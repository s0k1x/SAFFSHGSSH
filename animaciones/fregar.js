// Friega los platos
export default {
  id: 'fregar', e: '🧽', label: 'Fregar', dur: 4.0, cat: 'Casa',
  fn(t, k, A) {
    const { arm, fingers, rot } = A;
    const v = Math.sin(t * 9);
    arm('R', { down: 1.15, fwd: 0.75 + v * 0.1, twist: -0.4, bend: 1.0, palm: 0.4 }, k);
    arm('L', { down: 1.15, fwd: 0.7 - v * 0.05, twist: -0.5, bend: 1.05, palm: 0.4 }, k);
    fingers('R', 0.5, k); fingers('L', 0.4, k);
    rot('Spine02', 0.18, 0, 0, k); rot('Head', 0.4, 0, 0, k);
  }
};
