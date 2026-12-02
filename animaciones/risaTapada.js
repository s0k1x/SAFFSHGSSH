// Se ríe tapándose la boca
export default {
  id: 'risaTapada', e: '🤭', label: 'Risa tapada', arms: 'R', dur: 2.6, cat: 'Emociones',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, SIDE, ik } = A;
    const b = Math.abs(Math.sin(t * 12));
    arm('R', { palm: -1.2, hand: -0.25 }, k);
    fingers('R', 0.15, k);
    ik('R', 'boca', [0, 0, 0.035], k, [-SIDE('R') * 0.2, -1, 0.1]);
    rot('Head', 0.1 + b * 0.04, 0.12, 0.1, k);
    rot('R_Clavicle', 0, 0, SIDE('R') * b * 0.06, k); rot('L_Clavicle', 0, 0, SIDE('L') * b * 0.06, k);
    morph('smile', 1 * k); morph('squint', 0.7 * k);
  }
};
