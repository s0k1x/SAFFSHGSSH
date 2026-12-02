// POSE: sentada en una silla o en el sofá (los pies quedan en el suelo)
export default {
  id: 'sentadaSilla', e: '🛋️', label: 'Sentada (sofá)', cat: 'Poses', pose: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, ik, SIDE } = A;
    const sw = Math.sin(t * 0.7) * 0.03;
    leg('L', 1.5, 1.45 + sw, k);
    leg('R', 1.5, 1.5 - sw, k);
    rot('L_Thigh', 0, SIDE('L') * 0.08, 0, k); rot('R_Thigh', 0, SIDE('R') * 0.08, 0, k);
    rot('Waist', -0.08, 0, 0, k);
    for (const s of ['L', 'R']) {
      arm(s, { palm: -0.3 }, A.armK(s) * k);
      fingers(s, 0.35, A.armK(s) * k);
      ik(s, s === 'L' ? 'musloL' : 'musloR', [0, 0.01, 0], A.armK(s) * k);   // manos sobre los muslos
    }
  }
};
