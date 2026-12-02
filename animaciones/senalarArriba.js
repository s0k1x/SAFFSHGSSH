// Señala hacia arriba
export default {
  id: 'senalarArriba', e: '☝️', label: 'Señalar arriba', arms: 'R', dur: 2.2, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, finger, rot, morph, SIDE } = A;
    arm('R', { down: -0.2, fwd: 0.6, bendUp: 1.0, palm: -1.2 }, k);
    finger('R', 'Index', -0.05, k);
    for (const f of ['Mid', 'Ring', 'Pinky']) finger('R', f, 1.45, k);
    rot('R_Thumb1', 0, -SIDE('R') * 0.6, 0, k);
    rot('Head', -0.25, 0.1, 0, k);
    morph('browUp', 0.5 * k); morph('mouthOpen', 0.15 * k);
  }
};
