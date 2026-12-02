// Juega a la consola con el mando
export default {
  id: 'jugarConsola', e: '🎮', label: 'Jugar a la consola', dur: 5.0, cat: 'Casa', prop: 'mando',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, seg, ik, SIDE } = A;
    const lean = Math.max(0, Math.sin(t * 0.9)) * 0.1;
    arm('R', { palm: -0.6 }, k); arm('L', { palm: -0.6 }, k);
    fingers('R', 0.6, k); fingers('L', 0.6, k);
    rot('R_Thumb1', 0, -SIDE('R') * (0.3 + Math.max(0, Math.sin(t * 15)) * 0.3), 0, k);
    rot('L_Thumb1', 0, -SIDE('L') * (0.3 + Math.max(0, Math.sin(t * 11)) * 0.3), 0, k);
    ik('R', 'delante', [SIDE('R') * 0.07, -0.04, -0.06], k); ik('L', 'delante', [SIDE('L') * 0.07, -0.04, -0.06], k);
    rot('Spine02', 0.1 + lean, 0, 0, k); rot('Head', 0.05, 0, 0, k);
    morph('browIn', lean * 4 * k); morph('pucker', 0.2 * k);
  }
};
