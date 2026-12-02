// Relajación profunda tumbada (autoestimulación intensa)
export default {
  id: 'relajacion', e: '😌', label: 'Relajación', dur: 10.0, cat: 'Poses', pose: true, lie: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph } = A;
    const L = 'L', R = 'R';
    const thrust = Math.sin(t * 4.5);
    const slow = Math.sin(t * 1.6);

    // Piernas abiertas y flexionadas
    leg(L, 0.7 + thrust * 0.08, 1.35, k);
    leg(R, 0.75 + thrust * 0.08, 1.4, k);

    // Cadera se mueve rítmicamente
    rot('Pelvis', -0.1 + thrust * 0.12, 0, 0, k);
    rot('Waist', -0.05, 0, 0, k);
    rot('Spine02', 0.08 + slow * 0.03, 0, 0, k);
    rot('Head', 0.2 + Math.abs(thrust) * 0.08, 0.15, 0, k);

    // Mano derecha entre las piernas (movimiento de penetración con dedos)
    arm(R, {
      down: 1.4 + thrust * 0.18,
      fwd: 0.55 + Math.sin(t * 3.2) * 0.1,
      bend: 1.15,
      twist: -0.65,
      palm: -0.8,
      hand: 0.3
    }, k);
    fingers(R, 0.7 + thrust * 0.25, k);

    // Mano izquierda apretando un pecho
    arm(L, {
      down: 0.3 + slow * 0.06,
      fwd: 0.6,
      bend: 1.25,
      twist: 0.25,
      palm: -0.5,
      hand: 0.15
    }, k);
    fingers(L, 0.5 + Math.sin(t * 3.8) * 0.2, k);

    // Expresión de placer fuerte
    morph('smile', 0.3 * k);
    morph('squint', 0.7 * k);
    morph('browUp', 0.5 * k);
  }
};
