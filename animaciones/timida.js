// Se pone tímida
export default {
  id: 'timida', e: '☺️', label: 'Tímida', dur: 3.6, cat: 'Emociones',
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph, SIDE } = A;
    const L = 'L', R = 'R';
    const sw = Math.sin(t * 2.6);
    for (const s of [L, R]) { arm(s, { down: 1.12, fwd: 0.55, twist: -0.8, bend: 1.4, palm: -0.2, hand: 0.15 }, k); fingers(s, 0.45, k); }
    rot('Spine02', 0.05, sw * 0.08, 0, k); rot('Head', 0.22, 0.2, 0.15, k);
    rot('L_Eye', 0.2, -0.3, 0, k); rot('R_Eye', 0.2, -0.3, 0, k);
    rot('L_Thigh', 0, SIDE(L) * -0.25, 0, k); leg(L, 0.1, 0.3, k);
    rot('L_Clavicle', 0, 0, SIDE(L) * 0.08, k); rot('R_Clavicle', 0, 0, SIDE(R) * 0.08, k);
    morph('smile', 0.7 * k); morph('browIn', 0.4 * k);
  }
};
