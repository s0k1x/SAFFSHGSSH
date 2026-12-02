// Lee un libro sujetándolo con las dos manos
export default {
  id: 'leer', e: '📖', label: 'Leer', dur: 6.0, cat: 'Casa', prop: 'libro',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, seg, ik, SIDE } = A;
    const pag = (t % 3 > 2.4) ? seg(t % 3, 2.4, 2.7) * (1 - seg(t % 3, 2.75, 3)) : 0;
    arm('R', { palm: -0.6 }, k); arm('L', { palm: -0.6 }, k);
    fingers('R', 0.5, k); fingers('L', 0.4, k);
    ik('R', 'delante', [SIDE('R') * 0.08, 0.04, -0.02], k);
    ik('L', 'delante', [SIDE('L') * (0.08 - pag * 0.1), 0.04 + pag * 0.03, -0.02], k);
    rot('Head', 0.35, Math.sin(t * 0.8) * 0.06, 0, k);
    rot('L_Eye', 0.2, Math.sin(t * 2.5) * 0.15, 0, k); rot('R_Eye', 0.2, Math.sin(t * 2.5) * 0.15, 0, k);
    morph('smile', 0.2 * k);
  }
};
