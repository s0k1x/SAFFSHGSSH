// Postura especial (de rodillas, cuerpo inclinado, mano detrás)
export default {
  id: 'posturaEspecial', e: '🪷', label: 'Postura Especial', dur: 9.0, cat: 'Poses', pose: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph } = A;
    const rock = Math.sin(t * 3.6);
    const deep = Math.sin(t * 2.9);

    leg('L', 1.25, 2.0, k); leg('R', 1.3, 2.05, k);
    rot('Pelvis', 0.35 + rock * 0.12, 0, 0, k);
    rot('Waist', 0.4, 0, 0, k);
    rot('Spine02', -0.15, 0, 0, k);
    rot('Head', 0.4 + deep * 0.1, 0.15, 0, k);

    // Mano derecha detrás (nalgas / entrada)
    arm('R', { down: 1.55 + deep * 0.15, fwd: -0.45, bend: 1.35, twist: 0.65, palm: 0.4, hand: -0.3 }, k);
    fingers('R', 0.7 + deep * 0.2, k);

    // Mano izquierda en pecho
    arm('L', { down: 0.35, fwd: 0.5, bend: 1.15, twist: -0.25, palm: -0.5 }, k);
    fingers('L', 0.45, k);

    morph('smile', 0.3 * k);
    morph('squint', 0.65 * k);
    morph('browUp', 0.45 * k);
  }
};
