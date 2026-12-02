// Ejercicio de respiración (de rodillas, cabeza moviéndose adelante-atrás rítmicamente)
export default {
  id: 'respiracion', e: '🌬️', label: 'Respiración', dur: 9.0, cat: 'Poses', pose: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph } = A;
    const thrust = Math.sin(t * 5.5);
    const deep = Math.sin(t * 3.1);

    leg('L', 1.3, 2.05, k); leg('R', 1.35, 2.1, k);
    rot('Pelvis', 0.2, 0, 0, k);
    rot('Waist', 0.3 + thrust * 0.05, 0, 0, k);
    rot('Spine02', 0.1, 0, 0, k);
    rot('Head', 0.55 + thrust * 0.28, 0, deep * 0.1, k);

    arm('L', { down: 0.2, fwd: 0.65, bend: 1.35, twist: 0.35, palm: -0.25 }, k);
    arm('R', { down: 0.2, fwd: 0.65, bend: 1.35, twist: -0.35, palm: -0.25 }, k);
    fingers('L', 0.45, k); fingers('R', 0.45, k);

    morph('smile', 0.15 * k);
    morph('squint', 0.7 * k);
    morph('browUp', 0.5 * k);
  }
};
