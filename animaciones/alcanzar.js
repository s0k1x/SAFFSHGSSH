// Estira el brazo derecho hacia delante para coger o dejar algo
export default {
  id: 'alcanzar', e: '🤲', label: 'Alcanzar', arms: 'R', dur: 1.4, cat: 'Casa',
  fn(t, k, A) {
    const { arm, fingers, rot, seg } = A;
    const r = seg(t, 0.1, 0.55) * (1 - seg(t, 0.85, 1.3));
    arm('R', { down: 1.2 - r * 0.45, fwd: 0.14 + r * 1.05, twist: -0.1, bend: 0.18 + (1 - r) * 0.3, palm: 0.15 - r * 1.2 }, k);
    fingers('R', 0.2 + (t > 0.6 ? 0.7 : 0) * r, k);
    rot('Spine02', r * 0.18, 0, 0, k); rot('Waist', r * 0.12, 0, 0, k);
    rot('Head', r * 0.15, 0, 0, k);
  }
};
