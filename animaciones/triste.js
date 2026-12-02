// Se pone triste: hombros caídos, mirada al suelo, cejas tristes
export default {
  id: 'triste', e: '😢', label: 'Triste', dur: 3.4, cat: 'Emociones',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, SIDE } = A;
    for (const s of ['L', 'R']) {
      arm(s, { down: 1.28, fwd: 0.22, twist: -0.5, bend: 0.5, palm: -0.1 }, k);
      fingers(s, 0.35, k);
      rot(s + '_Clavicle', 0, 0, -SIDE(s) * 0.08, k);
    }
    rot('Spine02', 0.12, 0, 0, k); rot('Spine01', 0.05, 0, 0, k);
    rot('Head', 0.3, Math.sin(t * 0.8) * 0.05, 0.05, k);
    rot('L_Eye', 0.2, 0, 0, k); rot('R_Eye', 0.2, 0, 0, k);
    morph('browIn', 1 * k); morph('blinkL', 0.3 * k); morph('blinkR', 0.3 * k);
  }
};
