// Estiramiento de flexibilidad (piernas abiertas + mano entre ellas)
export default {
  id: 'flexibilidad', e: '🧘', label: 'Flexibilidad', dur: 9.0, cat: 'Poses', pose: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph } = A;
    const L = 'L', R = 'R';
    const pulse = Math.sin(t * 3.8);
    const slow = Math.sin(t * 1.4);

    // Piernas bien abiertas
    leg(L, 0.85, 1.55 + slow * 0.08, k);
    leg(R, 0.9, 1.6 + slow * 0.08, k);

    // Cadera y torso inclinados hacia atrás un poco
    rot('Pelvis', -0.15 + slow * 0.05, 0, 0, k);
    rot('Waist', -0.25, 0, 0, k);
    rot('Spine02', 0.18, 0, 0, k);
    rot('Head', 0.25 + pulse * 0.04, 0, 0.08, k);

    // Mano derecha bajando entre las piernas (dedos)
    arm(R, {
      down: 1.35 + pulse * 0.12,
      fwd: 0.45 + Math.sin(t * 2.6) * 0.15,
      bend: 1.05,
      twist: -0.55,
      palm: -0.7,
      hand: 0.25
    }, k);
    fingers(R, 0.55 + pulse * 0.3, k);

    // Mano izquierda en un pecho
    arm(L, {
      down: 0.4,
      fwd: 0.5,
      bend: 1.2,
      twist: 0.3,
      palm: -0.45,
      hand: 0.1
    }, k);
    fingers(L, 0.45, k);

    // Expresión intensa
    morph('smile', 0.4 * k);
    morph('squint', 0.55 * k);
    morph('browUp', 0.45 * k);
  }
};
