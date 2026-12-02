// Cara y gesto de sorpresa
export default {
  id: 'sorpresa', e: '😮', label: 'Sorpresa', dur: 2.0, cat: 'Emociones',
  fn(t, k, A) {
    const { arm, fingers, rot, morph } = A;
    const L = 'L', R = 'R';
    rot('Spine02', -0.1, 0, 0, k); rot('Head', -0.12, 0, 0, k);
    for (const s of [L, R]) arm(s, { down: 1.6, fwd: 0.4, bend: 1.6, palm: -1.0 }, k);
    fingers(L, -0.2, k); fingers(R, -0.2, k);
    morph('browUp', 1 * k); morph('mouthOpen', 0.8 * k);
    rot('JawRoot', 0.2, 0, 0, k);
  }
};
