// Sacude las manos (como para secárselas o soltar nervios)
export default {
  id: 'sacudirManos', e: '💦', label: 'Sacudir manos', dur: 1.8, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, fingers, morph } = A;
    const v = Math.sin(t * 28) * A.env(t, 1.8, 0.3, 0.4);
    for (const s of ['L', 'R']) {
      arm(s, { down: 1.15, fwd: 0.6, bend: 1.0, palm: 0.2, hand: v * 0.6 }, k);
      fingers(s, 0.05, k);
    }
    morph('pucker', 0.3 * k);
  }
};
