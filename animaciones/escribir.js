// Escribe un mensaje en el móvil con las dos manos
export default {
  id: 'escribir', e: '💬', label: 'Escribir mensaje', dur: 4.5, cat: 'Casa', prop: 'movil',
  fn(t, k, A) {
    const { arm, fingers, rot, SIDE } = A;
    arm('R', { down: 1.2, fwd: 0.6, twist: -0.4, bend: 1.7, palm: -1.0 }, k);
    arm('L', { down: 1.2, fwd: 0.6, twist: -0.5, bend: 1.65, palm: -1.0 }, k);
    fingers('R', 0.5, k); fingers('L', 0.5, k);
    rot('R_Thumb1', 0, -SIDE('R') * (0.3 + Math.max(0, Math.sin(t * 13)) * 0.35), 0, k);
    rot('L_Thumb1', 0, -SIDE('L') * (0.3 + Math.max(0, Math.sin(t * 13 + 1.6)) * 0.35), 0, k);
    rot('Head', 0.38, 0, 0, k);
  }
};
