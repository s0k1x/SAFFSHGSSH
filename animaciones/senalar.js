// Te señala con el dedo
export default {
  id: 'senalar', e: '👉', label: 'Señalar', arms: 'R', dur: 2.4, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, finger, rot, morph, SIDE } = A;
    const p = Math.sin(t * 7) * 0.04;
    arm('R', { down: 0.55, fwd: 1.25 + p, twist: -0.25, bend: 0.25, palm: -0.6 }, k);
    finger('R', 'Index', -0.05, k);
    finger('R', 'Mid', 1.4, k); finger('R', 'Ring', 1.45, k); finger('R', 'Pinky', 1.5, k);
    rot('R_Thumb1', 0, -SIDE('R') * 0.6, 0, k);
    rot('Head', 0.02, 0.06, -0.08, k);
    morph('smile', 0.7 * k); morph('browUp', 0.4 * k);
  }
};
