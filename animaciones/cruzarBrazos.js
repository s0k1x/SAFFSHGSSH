// Cruza los brazos sobre el pecho
export default {
  id: 'cruzarBrazos', e: '🙎', label: 'Brazos cruzados', dur: 3.5, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, fingers, rot, morph } = A;
    arm('R', { down: 1.15, fwd: 0.75, twist: -0.95, bend: 1.95, palm: 0.2 }, k);
    arm('L', { down: 1.2, fwd: 0.6, twist: -1.05, bend: 2.05, palm: 0.2 }, k);
    fingers('R', 0.5, k); fingers('L', 0.5, k);
    rot('Head', 0.02, 0.1, 0.06, k);
    morph('pucker', 0.2 * k);
  }
};
