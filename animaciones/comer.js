// Da mordiscos a lo que lleva en la mano derecha
export default {
  id: 'comer', e: '🍎', label: 'Comer', arms: 'R', dur: 2.6, cat: 'Casa',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, seg, ik, SIDE } = A;
    const up = seg(t, 0.2, 0.7) * (1 - seg(t, 1.3, 1.8));
    const chew = t > 1.4 ? Math.max(0, Math.sin(t * 14)) * (1 - seg(t, 2.2, 2.6)) : 0;
    arm('R', { down: 1.25, fwd: 0.5, bend: 0.8, palm: -0.5, hand: -0.2, twist: 0.05 }, k);
    fingers('R', 0.7, k);
    ik('R', 'boca', [0, -0.02, 0.06], k * up, [SIDE('R') * 0.5, -1, 0.1], [-SIDE('R'), 0.2, 0.4]);
    rot('Head', up * 0.08, 0, 0, k);
    rot('JawRoot', up * 0.12 + chew * 0.06, 0, 0, k);
    morph('mouthOpen', (up * 0.5 + chew * 0.15) * k); morph('smile', (t > 1.6 ? 0.5 : 0) * k);
  }
};
