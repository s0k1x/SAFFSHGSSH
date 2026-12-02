// Relajación total (tumbada boca arriba, piernas muy abiertas, ambas manos activas)
export default {
  id: 'relajacionTotal', e: '🛁', label: 'Relajación Total', dur: 11.0, cat: 'Poses', pose: true, lie: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph } = A;
    const thrust = Math.sin(t * 4.8);
    const slow = Math.sin(t * 1.7);

    leg('L', 0.85 + thrust * 0.1, 1.6, k);
    leg('R', 0.9 + thrust * 0.1, 1.65, k);
    rot('Pelvis', -0.15 + thrust * 0.15, 0, 0, k);
    rot('Waist', -0.08, 0, 0, k);
    rot('Spine02', 0.1, 0, 0, k);
    rot('Head', 0.25 + Math.abs(thrust) * 0.1, 0.2, 0, k);

    // Mano derecha profunda entre piernas
    arm('R', { down: 1.5 + thrust * 0.22, fwd: 0.55, bend: 1.25, twist: -0.75, palm: -0.9, hand: 0.4 }, k);
    fingers('R', 0.8 + thrust * 0.2, k);

    // Mano izquierda en pecho / pezón
    arm('L', { down: 0.25 + slow * 0.08, fwd: 0.6, bend: 1.3, twist: 0.3, palm: -0.55 }, k);
    fingers('L', 0.55 + Math.sin(t * 3.5) * 0.25, k);

    morph('smile', 0.2 * k);
    morph('squint', 0.75 * k);
    morph('browUp', 0.55 * k);
  }
};
