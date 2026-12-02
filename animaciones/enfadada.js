// Se enfada: manos en la cadera, ceño fruncido y pie golpeando el suelo
export default {
  id: 'enfadada', e: '😠', label: 'Enfadada', dur: 3.2, cat: 'Emociones',
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph, ik, SIDE } = A;
    for (const s of ['L', 'R']) {
      arm(s, { palm: 0.2, hand: 0.35 }, k);
      fingers(s, 0.5, k);
      ik(s, s === 'L' ? 'caderaL' : 'caderaR', [SIDE(s) * 0.02, 0, 0], k, [SIDE(s) * 1, -0.3, -0.6]);
    }
    const tap = Math.max(0, Math.sin(t * 9));
    rot('R_Foot', -tap * 0.35, 0, 0, k);
    leg('R', 0.08, 0.16, k);
    rot('Head', 0.1, -0.12, 0.06, k);
    rot('Spine02', 0.04, 0, 0, k);
    morph('browDown', 1 * k); morph('squint', 0.45 * k); morph('pucker', 0.4 * k);
  }
};
