// Se hace un selfie con el móvil
export default {
  id: 'selfie', e: '🤳', label: 'Selfie', arms: 'R', dur: 3.0, cat: 'Casa', prop: 'movil',
  fn(t, k, A) {
    const { arm, fingers, rot, morph } = A;
    arm('R', { down: 0.45, fwd: 1.05, twist: -0.3, bend: 0.4, palm: -1.4, hand: 0.2 }, k);
    fingers('R', 0.6, k);
    rot('Head', -0.08, -0.15, -0.15, k);
    morph('smile', 1 * k); morph('squint', 0.3 * k);
  }
};
