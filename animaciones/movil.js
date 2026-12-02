// Mira el móvil deslizando con el pulgar
export default {
  id: 'movil', e: '📱', label: 'Mirar el móvil', arms: 'R', dur: 5.0, cat: 'Casa', prop: 'movil',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, seg, ik, SIDE } = A;
    arm('R', { palm: -1.0, hand: -0.2 }, k);
    fingers('R', 0.55, k);
    rot('R_Thumb1', 0, -SIDE('R') * (0.3 + Math.max(0, Math.sin(t * 4)) * 0.3), 0, k);
    ik('R', 'delante', [-SIDE('R') * 0.02, 0.0, -0.06], k);
    rot('Head', 0.35, 0, 0, k); rot('L_Eye', 0.25, 0, 0, k); rot('R_Eye', 0.25, 0, 0, k);
    morph('smile', (Math.sin(t * 0.9) > 0.6 ? 0.6 : 0.1) * k);
  }
};
