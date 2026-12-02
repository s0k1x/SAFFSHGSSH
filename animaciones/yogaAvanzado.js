// Yoga avanzado (piernas abiertas de pie + mano entre piernas + pecho)
export default {
  id: 'yogaAvanzado', e: '🕉️', label: 'Yoga Avanzado', dur: 10.0, cat: 'Poses', standing: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph } = A;
    const pulse = Math.sin(t * 4.0);
    const sway = Math.sin(t * 1.8);

    leg('L', 0.4, 0.95 + sway * 0.1, k);
    leg('R', 0.45, 1.0 + sway * 0.1, k);
    rot('Pelvis', 0.1 + pulse * 0.08, 0, 0, k);
    rot('Waist', 0.2, 0, 0, k);
    rot('Head', 0.2 + pulse * 0.06, 0.15, 0, k);

    // Mano derecha entre piernas (dedos)
    arm('R', { down: 1.45 + pulse * 0.2, fwd: 0.5, bend: 1.2, twist: -0.7, palm: -0.85, hand: 0.35 }, k);
    fingers('R', 0.75 + pulse * 0.2, k);

    // Mano izquierda en pecho
    arm('L', { down: 0.35, fwd: 0.55, bend: 1.15, twist: 0.3, palm: -0.5 }, k);
    fingers('L', 0.5, k);

    morph('smile', 0.35 * k);
    morph('squint', 0.6 * k);
    morph('browUp', 0.45 * k);
  }
};
