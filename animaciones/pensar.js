// Mano en la barbilla, mirando arriba
export default {
  id: 'pensar', e: '🤔', label: 'Pensar', dur: 3.6, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, finger, fingers, rot, morph, seg, ik, SIDE } = A;
    const L = 'L', R = 'R';
    // mano derecha bajo la barbilla; la izquierda sujeta el codo derecho
    arm(R, { palm: -0.4, hand: -0.4 }, k);
    fingers(R, 0.6, k);
    const tap = Math.max(0, Math.sin(t * 6)) * seg(t, 1.2, 1.6) * (1 - seg(t, 2.8, 3.1));
    finger(R, 'Index', 0.6 - tap * 0.5, k);
    ik(R, 'barbilla', [0, -0.025, 0.03], k, [-SIDE(R) * 0.1, -1, 0.2]);
    ik(L, 'brazoR', [0, -0.1, 0.05], k, [SIDE(L) * 0.4, -1, 0.3]);
    fingers(L, 0.5, k);
    rot('Head', -0.12, 0.25, 0.15, k);
    rot('L_Eye', -0.25, 0.25, 0, k); rot('R_Eye', -0.25, 0.25, 0, k);
    morph('browIn', 0.7 * k); morph('pucker', 0.35 * k);
  }
};
