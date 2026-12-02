// Meditación profunda (de rodillas, boca abierta, movimiento de cabeza)
export default {
  id: 'meditacion', e: '🙏', label: 'Meditación', dur: 8.0, cat: 'Poses', pose: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph } = A;
    const bob = Math.sin(t * 4.2);
    const deep = Math.sin(t * 2.8);

    leg('L', 1.35, 2.1, k); leg('R', 1.4, 2.15, k);
    rot('Pelvis', 0.25, 0, 0, k);
    rot('Waist', 0.35, 0, 0, k);
    rot('Spine02', 0.15, 0, 0, k);
    rot('Head', 0.45 + bob * 0.18, 0, deep * 0.08, k);

    // Manos a los lados de la cabeza / agarrando
    arm('L', { down: 0.15, fwd: 0.7, bend: 1.4, twist: 0.4, palm: -0.3, hand: 0.2 }, k);
    arm('R', { down: 0.15, fwd: 0.7, bend: 1.4, twist: -0.4, palm: -0.3, hand: 0.2 }, k);
    fingers('L', 0.5, k); fingers('R', 0.5, k);

    morph('smile', 0.2 * k);
    morph('squint', 0.65 * k);
    morph('browUp', 0.4 * k);
  }
};
