// Signo de la paz con guiño
export default {
  id: 'paz', e: '✌️', label: 'Paz', arms: 'R', dur: 2.6, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, finger, rot, morph, SIDE, env } = A;
    const L = 'L', R = 'R';
    arm(R, { down: 0.25, fwd: 0.6, bendUp: 2.2, palm: -1.4, hand: 0.1 }, k);
    finger(R, 'Index', -0.05, k); finger(R, 'Mid', -0.05, k);
    finger(R, 'Ring', 1.4, k); finger(R, 'Pinky', 1.5, k);
    rot('R_Thumb1', 0, -SIDE(R) * 0.7, 0, k);
    rot('R_Index1', 0, SIDE(R) * 0.12, 0, k); rot('R_Mid1', 0, -SIDE(R) * 0.12, 0, k);
    rot('Head', 0.03, 0.1, -0.2, k);
    morph('smile', 1 * k);
    morph('blinkR', env(t - 0.6, 0.6, 0.1, 0.15) * k);
  }
};
