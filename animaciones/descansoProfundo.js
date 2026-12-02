// Descanso profundo (tumbada de lado, pierna levantada, mano entre piernas)
export default {
  id: 'descansoProfundo', e: '😴', label: 'Descanso Profundo', dur: 10.0, cat: 'Poses', pose: true, lie: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph } = A;
    const pulse = Math.sin(t * 3.9);
    const slow = Math.sin(t * 1.6);

    leg('L', 0.4, 0.6, k);
    leg('R', 0.95 + pulse * 0.12, 1.5, k);
    rot('Pelvis', -0.05 + pulse * 0.1, 0.2, 0, k);
    rot('Waist', 0, 0.15, 0, k);
    rot('Spine02', 0.08, 0.1, 0, k);
    rot('Head', 0.2 + slow * 0.08, 0.3, 0, k);

    // Mano derecha entre piernas
    arm('R', { down: 1.4 + pulse * 0.2, fwd: 0.4, bend: 1.2, twist: -0.6, palm: -0.75, hand: 0.35 }, k);
    fingers('R', 0.75 + pulse * 0.2, k);

    // Mano izquierda en pecho
    arm('L', { down: 0.3, fwd: 0.5, bend: 1.15, twist: 0.25, palm: -0.45 }, k);
    fingers('L', 0.5, k);

    morph('smile', 0.25 * k);
    morph('squint', 0.7 * k);
    morph('browUp', 0.4 * k);
  }
};
