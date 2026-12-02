// Calentamiento (de pie, se toca nalgas y pechos de forma intensa)
export default {
  id: 'calentamiento', e: '🔥', label: 'Calentamiento', dur: 8.0, cat: 'Poses', standing: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph } = A;
    const wave = Math.sin(t * 3.5);
    const sway = Math.sin(t * 2.0);

    leg('L', 0.2, 0.5, k); leg('R', 0.25, 0.55, k);
    rot('Pelvis', 0, sway * 0.12, 0, k);
    rot('Waist', 0.1, sway * 0.08, 0, k);
    rot('Head', 0.15, 0.2, 0, k);

    // Mano derecha en nalga
    arm('R', { down: 1.25 + wave * 0.12, fwd: -0.2, bend: 1.0, twist: 0.5, palm: 0.35, hand: -0.2 }, k);
    fingers('R', 0.55, k);

    // Mano izquierda en pecho
    arm('L', { down: 0.3 + Math.sin(t * 3.0) * 0.1, fwd: 0.55, bend: 1.2, twist: -0.35, palm: -0.55 }, k);
    fingers('L', 0.5 + Math.sin(t * 4.0) * 0.2, k);

    morph('smile', 0.6 * k);
    morph('squint', 0.45 * k);
  }
};
