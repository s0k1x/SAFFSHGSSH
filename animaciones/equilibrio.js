// Equilibrio (de pie con una pierna levantada, se toca intensamente)
export default {
  id: 'equilibrio', e: '⚖️', label: 'Equilibrio', dur: 8.5, cat: 'Poses', standing: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph } = A;
    const pulse = Math.sin(t * 4.2);
    const sway = Math.sin(t * 1.5);

    leg('L', 0.15, 0.3, k);
    leg('R', 0.9 + pulse * 0.1, 1.4, k); // pierna levantada y abierta
    rot('Pelvis', 0.05 + sway * 0.08, 0, 0, k);
    rot('Waist', 0.15, 0, 0, k);
    rot('Head', 0.2, 0.25, 0, k);

    // Mano derecha entre piernas
    arm('R', { down: 1.3 + pulse * 0.18, fwd: 0.45, bend: 1.2, twist: -0.65, palm: -0.8, hand: 0.3 }, k);
    fingers('R', 0.7, k);

    // Mano izquierda en pecho
    arm('L', { down: 0.3, fwd: 0.55, bend: 1.2, twist: 0.3, palm: -0.5 }, k);
    fingers('L', 0.5, k);

    morph('smile', 0.4 * k);
    morph('squint', 0.55 * k);
  }
};
