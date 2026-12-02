// POSE: se queda en cuclillas hasta que le digas que se levante
export default {
  id: 'agachada', e: '🧎', label: 'Agacharse', cat: 'Poses', pose: true,
  fn(k, t, A) {
    const { arm, fingers, leg, rot, ik, SIDE } = A;
    const b = Math.sin(t * 1.5) * 0.02;
    leg('L', 1.25 + b, 2.35 + b * 2, k);
    leg('R', 1.2 + b, 2.3 + b * 2, k);
    rot('L_Thigh', 0, 0, 0.12 * SIDE('L'), k); rot('R_Thigh', 0, 0, 0.12 * SIDE('R'), k);
    rot('Waist', 0.45, 0, 0, k); rot('Spine02', 0.1, 0, 0, k);
    rot('Head', -0.35, 0, 0, k);
    for (const s of ['L', 'R']) {
      arm(s, { palm: -0.3 }, A.armK(s) * k);
      fingers(s, 0.35, A.armK(s) * k);
      ik(s, s === 'L' ? 'rodillaL' : 'rodillaR', [0, 0.03, 0.02], A.armK(s) * k);   // manos sobre las rodillas
    }
  }
};
