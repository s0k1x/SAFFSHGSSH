// Bosteza tapándose la boca
export default {
  id: 'bostezar', e: '🥱', label: 'Bostezo', arms: 'R', dur: 3.4, cat: 'Emociones',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, SIDE, seg } = A;
    const L = 'L', R = 'R';
    const o = seg(t, 0.3, 1.4) * (1 - seg(t, 2.4, 3.1));
    arm(R, { down: 1.25, fwd: 0.9, bend: 2.3, palm: -1.2, hand: -0.2 }, k);
    fingers(R, 0.15, k);
    rot('Head', -0.25 * o, 0, 0.05, k); rot('Spine02', -0.1 * o, 0, 0, k);
    rot('JawRoot', 0.32 * o, 0, 0, k);
    morph('mouthOpen', o * k); morph('blinkL', o * 0.9 * k); morph('blinkR', o * 0.9 * k); morph('browIn', o * 0.5 * k);
    rot('L_Clavicle', 0, 0, SIDE(L) * o * 0.1, k); rot('R_Clavicle', 0, 0, SIDE(R) * o * 0.1, k);
  }
};
