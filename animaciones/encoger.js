// Se encoge de hombros (no sé)
export default {
  id: 'encoger', e: '🤷', label: 'No sé', dur: 2.2, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, rot, morph, SIDE, env } = A;
    const L = 'L', R = 'R';
    const e = env(t, 2.2, 0.3, 0.6);
    rot('L_Clavicle', 0, 0, SIDE(L) * 0.22, k * e);
    rot('R_Clavicle', 0, 0, SIDE(R) * 0.22, k * e);
    for (const s of [L, R]) arm(s, { down: 0.9, bend: 1.4, twist: -0.5, palm: 0.8 }, k);
    rot('Head', 0, 0, 0.18, k);
    morph('browUp', 0.9 * k); morph('pucker', 0.3 * k);
  }
};
