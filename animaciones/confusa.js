// Cara de confusión: cabeza ladeada, cejas y rascarse la cabeza
export default {
  id: 'confusa', e: '😕', label: 'Confusa', arms: 'R', dur: 2.6, cat: 'Emociones',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, ik, SIDE } = A;
    const r = Math.sin(t * 10) * 0.012;   // se rasca la cabeza
    arm('R', { palm: -0.6, hand: 0.4 }, k);
    fingers('R', 0.4, k);
    ik('R', 'cabezaR', [0.015, 0.02 + r, 0.0], k, [-SIDE('R') * 1, -0.3, 0]);
    rot('Head', 0.05, 0.1, 0.25, k);
    morph('browIn', 0.6 * k); morph('pucker', 0.3 * k);
  }
};
