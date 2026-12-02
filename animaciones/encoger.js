// Se encoge de hombros (no sé)
export default {
  id: 'encoger', e: '🤷', label: 'No sé', dur: 2.2, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, env, ik, SIDE } = A;
    const e = env(t, 2.2, 0.3, 0.6);
    rot('L_Clavicle', 0, 0, SIDE('L') * 0.22, k * e);
    rot('R_Clavicle', 0, 0, SIDE('R') * 0.22, k * e);
    for (const s of ['L', 'R']) {
      arm(s, { palm: 0.9 }, k);
      fingers(s, 0.1, k);
      // codos pegados, antebrazos hacia fuera y palmas hacia arriba
      ik(s, 'raiz', [SIDE(s) * 0.3, 1.12, 0.16], k, [SIDE(s) * 0.2, -1, -0.6], [SIDE(s) * 0.8, 0.2, 0.6]);
    }
    rot('Head', 0, 0, 0.18, k);
    morph('browUp', 0.9 * k); morph('pucker', 0.3 * k);
  }
};
