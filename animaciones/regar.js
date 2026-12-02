// Riega una planta con la regadera de la mano derecha
export default {
  id: 'regar', e: '🌱', label: 'Regar', arms: 'R', dur: 3.4, cat: 'Casa',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, seg } = A;
    const r = seg(t, 0.2, 0.8) * (1 - seg(t, 2.8, 3.3));
    const pour = r * (0.8 + Math.sin(t * 3) * 0.2);
    arm('R', { down: 1.15 - r * 0.2, fwd: 0.3 + r * 0.6, bend: 0.4, palm: 0.1, hand: pour * 0.6, twist: -0.1 }, k);
    fingers('R', 0.75, k);
    rot('Spine02', r * 0.2, 0, 0, k); rot('Head', r * 0.3, 0, 0, k);
    morph('smile', 0.6 * k);
  }
};
