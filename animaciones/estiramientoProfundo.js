// Estiramiento profundo (a cuatro patas / doggy)
export default {
  id: 'estiramientoProfundo', e: '🐕', label: 'Estiramiento Profundo', dur: 9.5, cat: 'Poses', pose: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph } = A;
    const rock = Math.sin(t * 3.8);
    const deep = Math.sin(t * 2.6);

    leg('L', 1.1, 1.8, k); leg('R', 1.15, 1.85, k);
    rot('Pelvis', 0.45 + rock * 0.15, 0, 0, k);
    rot('Waist', 0.55, 0, 0, k);
    rot('Spine02', -0.2, 0, 0, k);
    rot('Head', 0.35 + deep * 0.1, 0.25, 0, k);

    // Brazos apoyados
    arm('L', { down: 1.5, fwd: -0.4, bend: 0.4, twist: 0.2, palm: 0.3 }, k);
    arm('R', { down: 1.5, fwd: -0.4, bend: 0.4, twist: -0.2, palm: 0.3 }, k);
    fingers('L', 0.2, k); fingers('R', 0.2, k);

    morph('smile', 0.25 * k);
    morph('squint', 0.65 * k);
    morph('browUp', 0.4 * k);
  }
};
