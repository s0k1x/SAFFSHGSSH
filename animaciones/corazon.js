// Hace un corazón con las manos
export default {
  id: 'corazon', e: '🫶', label: 'Corazón', dur: 3.0, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, ik, SIDE } = A;
    for (const s of ['L', 'R']) {
      arm(s, { palm: -0.9, hand: 0.25 }, k);
      fingers(s, 0.75, k);
      rot(s + '_Thumb1', 0, SIDE(s) * 0.3, 0, k);
      ik(s, 'delante', [SIDE(s) * 0.03, 0.17, -0.02], k, [SIDE(s) * 1, -0.6, -0.3]);
    }
    rot('Head', 0.05, 0, -0.15, k);
    morph('smile', 1 * k); morph('squint', 0.35 * k);
  }
};
