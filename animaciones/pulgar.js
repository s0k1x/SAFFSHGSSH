// Levanta el pulgar (¡bien!)
export default {
  id: 'pulgar', e: '👍', label: 'Pulgar arriba', arms: 'R', dur: 2.0, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, finger, rot, morph, SIDE } = A;
    arm('R', { down: 1.0, fwd: 0.9, twist: -0.2, bend: 1.4, palm: -1.4 }, k);
    for (const f of ['Index', 'Mid', 'Ring', 'Pinky']) finger('R', f, 1.45, k);
    rot('R_Thumb1', 0, SIDE('R') * 0.5, -SIDE('R') * 0.6, k);
    rot('Head', 0.03, 0, -0.1, k);
    morph('smile', 0.85 * k);
  }
};
