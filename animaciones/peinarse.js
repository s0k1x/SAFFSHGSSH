// Se peina con la mano
export default {
  id: 'peinarse', e: '💇‍♀️', label: 'Peinarse', arms: 'R', dur: 3.2, cat: 'Casa',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, ik, SIDE } = A;
    const p = (t * 1.3) % 1;   // pasada de la mano por el pelo, de arriba hacia el lado
    arm('R', { palm: -0.4, hand: 0.3 }, k);
    fingers('R', 0.25, k);
    ik('R', 'cabezaR', [0.01, 0.07 - p * 0.12, 0.05 - p * 0.12], k, [-SIDE('R') * 1, -0.2, 0]);
    rot('Head', 0.05, -0.1, 0.18, k);
    morph('smile', 0.3 * k);
  }
};
