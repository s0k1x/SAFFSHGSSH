// Gesto de OK con la mano
export default {
  id: 'ok', e: '👌', label: 'OK', arms: 'R', dur: 2.0, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, finger, rot, morph, SIDE } = A;
    arm('R', { down: 0.6, fwd: 0.7, bendUp: 1.6, palm: -1.3 }, k);
    finger('R', 'Index', 0.9, k); finger('R', 'Mid', 0.05, k); finger('R', 'Ring', 0.1, k); finger('R', 'Pinky', 0.15, k);
    rot('R_Thumb1', 0, -SIDE('R') * 0.55, 0, k);
    rot('Head', 0.02, 0.05, -0.08, k);
    morph('smile', 0.7 * k); morph('blinkR', A.env(t - 0.5, 0.6, 0.1, 0.15) * k);
  }
};
