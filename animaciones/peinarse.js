// Se peina con la mano
export default {
  id: 'peinarse', e: '💇‍♀️', label: 'Peinarse', arms: 'R', dur: 3.2, cat: 'Casa',
  fn(t, k, A) {
    const { arm, fingers, rot, morph } = A;
    const p = (t * 1.3) % 1;
    arm('R', { down: -0.35 + p * 0.5, fwd: 0.4, bendUp: 2.0 - p * 0.5, palm: -0.4, hand: 0.3 }, k);
    fingers('R', 0.25, k);
    rot('Head', 0.05, -0.1, 0.18, k);
    morph('smile', 0.3 * k);
  }
};
