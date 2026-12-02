// Saluda con la mano derecha
export default {
  id: 'saludar', e: '👋', label: 'Saludar', arms: 'R', dur: 2.6, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, SIDE, env } = A;
    const L = 'L', R = 'R';
    const w = Math.sin(t * 11) * env(t, 2.6, 0.6, 0.6);
    arm(R, { down: -0.05, bendUp: 1.75, palm: -1.25, fwd: 0.39, bend: 0.18, twist: 0.15 }, k);
    rot('R_Forearm', 0, 0, SIDE(R) * w * 0.3, k);
    rot('R_Hand', 0, 0, SIDE(R) * w * 0.25, k);
    fingers(R, -0.1, k);
    rot('Head', 0.03, 0, -0.12, k); rot('Spine02', 0, 0, 0.05, k);
    morph('smile', 0.85 * k); morph('browUp', 0.35 * k);
  }
};
