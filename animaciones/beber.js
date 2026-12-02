// Bebe de la botella que lleva en la mano derecha
export default {
  id: 'beber', e: '🥤', label: 'Beber', arms: 'R', dur: 3.2, cat: 'Casa',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, seg, ik, SIDE } = A;
    const up = seg(t, 0.2, 0.8) * (1 - seg(t, 2.5, 3.0));
    const sorbo = up * (0.5 + 0.5 * Math.sin(t * 5)) * seg(t, 0.8, 1.0);
    arm('R', { down: 1.25, fwd: 0.4, bend: 0.4, palm: -0.6 * up, hand: -0.25 * up - sorbo * 0.15, twist: 0.1 }, k);
    fingers('R', 0.75, k);
    ik('R', 'boca', [0.0, -0.03, 0.07], k * up, [SIDE('R') * 0.5, -1, 0.1], [-SIDE('R'), 0.1, 0.3]);
    rot('Head', -0.3 * up - sorbo * 0.05, 0, 0, k); rot('Spine02', -0.06 * up, 0, 0, k);
    morph('blinkL', up * 0.6 * k); morph('blinkR', up * 0.6 * k); morph('pucker', up * 0.4 * k);
  }
};
