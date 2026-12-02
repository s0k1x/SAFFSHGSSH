// Da una vuelta completa
export default {
  id: 'girar', e: '🌀', label: 'Girar', dur: 2.2, cat: 'Baile', standing: true,
  fn(t, k, A) {
    const { arm, leg, rot, morph, seg, root } = A;
    const L = 'L', R = 'R';
    const p = seg(t, 0.25, 1.85);
    root.spin += p * Math.PI * 2;
    const step = Math.sin(t * 14) * (p > 0 && p < 1 ? 1 : 0);
    leg(L, Math.max(0, step) * 0.25, Math.max(0, step) * 0.5, k);
    leg(R, Math.max(0, -step) * 0.25, Math.max(0, -step) * 0.5, k);
    for (const s of [L, R]) arm(s, { down: 0.6, fwd: 0.1, bend: 0.3, palm: 0.3 }, k);
    rot('Head', -0.05, 0, 0.08, k);
    morph('smile', 0.95 * k);
  }
};
