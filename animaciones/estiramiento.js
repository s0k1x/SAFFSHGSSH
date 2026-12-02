// Estiramiento de cadera (nalgas + penetración con objeto imaginario)
export default {
  id: 'estiramiento', e: '🤸', label: 'Estiramiento', dur: 8.5, cat: 'Poses', standing: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph } = A;
    const L = 'L', R = 'R';
    const rock = Math.sin(t * 3.2);
    const deep = Math.sin(t * 2.4);

    // Postura ligeramente agachada y abierta
    leg(L, 0.55, 0.9 + rock * 0.1, k);
    leg(R, 0.6, 0.95 + rock * 0.1, k);

    rot('Pelvis', 0.15 + rock * 0.1, 0, 0, k);
    rot('Waist', 0.25, 0, 0, k);
    rot('Spine02', -0.1, 0, 0, k);
    rot('Head', 0.15, 0.2, 0, k);

    // Mano derecha detrás / entre nalgas (penetración)
    arm(R, {
      down: 1.5 + deep * 0.15,
      fwd: -0.35 + Math.sin(t * 2.8) * 0.1,
      bend: 1.3,
      twist: 0.7,
      palm: 0.4,
      hand: -0.25
    }, k);
    fingers(R, 0.65 + deep * 0.2, k);

    // Mano izquierda en pecho
    arm(L, {
      down: 0.45,
      fwd: 0.5,
      bend: 1.1,
      twist: -0.3,
      palm: -0.55,
      hand: 0.1
    }, k);
    fingers(L, 0.4, k);

    morph('smile', 0.5 * k);
    morph('squint', 0.6 * k);
    morph('browUp', 0.35 * k);
  }
};
