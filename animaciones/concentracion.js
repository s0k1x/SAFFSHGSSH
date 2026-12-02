// Concentración (sentada con piernas abiertas, ambas manos trabajando)
export default {
  id: 'concentracion', e: '🧠', label: 'Concentración', dur: 10.0, cat: 'Poses', pose: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph } = A;
    const pulse = Math.sin(t * 4.5);
    const slow = Math.sin(t * 1.9);

    leg('L', 0.9, 1.5 + slow * 0.1, k);
    leg('R', 0.95, 1.55 + slow * 0.1, k);
    rot('Pelvis', -0.1 + pulse * 0.1, 0, 0, k);
    rot('Waist', -0.2, 0, 0, k);
    rot('Spine02', 0.15, 0, 0, k);
    rot('Head', 0.3 + pulse * 0.08, 0, 0.1, k);

    // Ambas manos entre las piernas / pecho
    arm('R', { down: 1.35 + pulse * 0.18, fwd: 0.5, bend: 1.15, twist: -0.6, palm: -0.75, hand: 0.3 }, k);
    fingers('R', 0.7 + pulse * 0.25, k);

    arm('L', { down: 0.4 + slow * 0.08, fwd: 0.55, bend: 1.2, twist: 0.25, palm: -0.45 }, k);
    fingers('L', 0.55, k);

    morph('smile', 0.3 * k);
    morph('squint', 0.7 * k);
    morph('browUp', 0.5 * k);
  }
};
