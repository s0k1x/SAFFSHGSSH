// Barre con la escoba
export default {
  id: 'barrer', e: '🧹', label: 'Barrer', dur: 4.0, cat: 'Casa', prop: 'escoba',
  fn(t, k, A) {
    const { arm, fingers, rot } = A;
    const v = Math.sin(t * 4);
    arm('R', { down: 1.0, fwd: 0.55 + v * 0.15, twist: -0.5, bend: 1.0, palm: 0.0 }, k);
    arm('L', { down: 1.15, fwd: 0.35 + v * 0.1, twist: -0.6, bend: 0.8, palm: 0.0 }, k);
    fingers('R', 0.75, k); fingers('L', 0.75, k);
    rot('Spine02', 0.12, v * 0.15, 0, k); rot('Head', 0.3, 0, 0, k);
  }
};
