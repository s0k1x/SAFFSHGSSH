// Baile con caderas y brazos
export default {
  id: 'bailar', e: '💃', label: 'Bailar', dur: 6.0, cat: 'Baile', standing: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph } = A;
    const L = 'L', R = 'R';
    const b = Math.sin(t * 7.5), h = Math.sin(t * 3.75);
    rot('Pelvis', 0, h * 0.18, h * 0.1, k);
    rot('Waist', 0, -h * 0.2, -h * 0.12, k);
    rot('Head', 0, h * 0.15, -h * 0.1, k);
    const bend = (b * 0.5 + 0.5) * 0.22;
    leg(L, bend, bend * 2, k); leg(R, bend, bend * 2, k);
    for (const s of [L, R]) arm(s, { down: 1.0 + (s === L ? h : -h) * 0.4, fwd: 0.4, bend: 1.6, palm: -0.4 }, k);
    fingers(L, 0.5, k); fingers(R, 0.5, k);
    morph('smile', 0.9 * k);
  }
};
