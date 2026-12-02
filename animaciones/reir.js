// Se ríe a carcajadas
export default {
  id: 'reir', e: '😂', label: 'Reír', dur: 2.6, cat: 'Emociones',
  fn(t, k, A) {
    const { arm, rot, morph, SIDE } = A;
    const L = 'L', R = 'R';
    const b = Math.abs(Math.sin(t * 13));
    rot('Spine02', -0.08 - b * 0.04, 0, 0, k);
    rot('Head', -0.12 - b * 0.05, 0, 0.08, k);
    rot('L_Clavicle', 0, 0, SIDE(L) * b * 0.08, k);
    rot('R_Clavicle', 0, 0, SIDE(R) * b * 0.08, k);
    arm(R, { down: 1.0, fwd: 0.5, bend: 1.5 }, k);
    arm(L, { down: 1.2, fwd: 0.15, bend: 0.3 }, k);
    morph('smile', 1.0 * k); morph('squint', 0.8 * k); morph('mouthOpen', 0.45 * k);
    rot('JawRoot', 0.08 + b * 0.06, 0, 0, k);
  }
};
