// Cara de confusión: cabeza ladeada, cejas y rascarse la cabeza
export default {
  id: 'confusa', e: '😕', label: 'Confusa', arms: 'R', dur: 2.6, cat: 'Emociones',
  fn(t, k, A) {
    const { arm, fingers, rot, morph } = A;
    const r = Math.sin(t * 10) * 0.06;
    arm('R', { down: -0.4, fwd: 0.5, bendUp: 2.2, palm: -0.6, hand: 0.4 + r }, k);
    fingers('R', 0.4, k);
    rot('Head', 0.05, 0.1, 0.25, k);
    morph('browIn', 0.6 * k); morph('pucker', 0.3 * k);
  }
};
