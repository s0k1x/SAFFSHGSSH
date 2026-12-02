// Hace un corazón con las manos
export default {
  id: 'corazon', e: '🫶', label: 'Corazón', dur: 3.0, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, SIDE } = A;
    const L = 'L', R = 'R';
    for (const s of [L, R]) {
      arm(s, { down: 1.0, fwd: 1.15, twist: -0.45, bend: 2.0, palm: -0.9, hand: 0.25 }, k);
      fingers(s, 0.75, k);
      rot(s + '_Thumb1', 0, SIDE(s) * 0.3, 0, k);
    }
    rot('Head', 0.05, 0, -0.15, k);
    morph('smile', 1 * k); morph('squint', 0.35 * k);
  }
};
