// Remueve en la sartén con la espátula
export default {
  id: 'cocinar', e: '🍳', label: 'Cocinar', arms: 'R', dur: 4.0, cat: 'Casa', prop: 'espatula',
  fn(t, k, A) {
    const { arm, fingers, rot, morph } = A;
    const c = Math.cos(t * 5), s = Math.sin(t * 5);
    arm('R', { down: 1.05 + s * 0.06, fwd: 0.85 + c * 0.12, twist: -0.2, bend: 0.9, palm: 0.2 }, k);
    fingers('R', 0.7, k);
    rot('Spine02', 0.15, 0, 0, k); rot('Head', 0.35, 0, 0, k);
    morph('smile', 0.4 * k);
  }
};
