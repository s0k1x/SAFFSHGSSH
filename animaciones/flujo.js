// Flujo (movimiento ondulatorio de cadera + manos en pechos y entre piernas)
export default {
  id: 'flujo', e: '🌊', label: 'Flujo', dur: 9.0, cat: 'Poses', standing: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph } = A;
    const wave = Math.sin(t * 3.3);
    const deep = Math.sin(t * 2.5);

    leg('L', 0.25, 0.6 + wave * 0.1, k);
    leg('R', 0.3, 0.65 + wave * 0.1, k);
    rot('Pelvis', 0.1 + wave * 0.15, 0, 0, k);
    rot('Waist', 0.2 + wave * 0.1, 0, 0, k);
    rot('Spine02', -0.05, 0, 0, k);
    rot('Head', 0.18, 0.15, 0, k);

    // Mano derecha entre piernas
    arm('R', { down: 1.4 + deep * 0.18, fwd: 0.45, bend: 1.15, twist: -0.7, palm: -0.8, hand: 0.3 }, k);
    fingers('R', 0.7 + deep * 0.2, k);

    // Mano izquierda en pechos
    arm('L', { down: 0.35 + Math.sin(t * 2.8) * 0.1, fwd: 0.55, bend: 1.2, twist: 0.3, palm: -0.5 }, k);
    fingers('L', 0.5, k);

    morph('smile', 0.45 * k);
    morph('squint', 0.55 * k);
  }
};
