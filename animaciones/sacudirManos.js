// Sacude las manos (como para secárselas o soltar nervios)
export default {
  id: 'sacudirManos', e: '💦', label: 'Sacudir manos', dur: 1.8, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, fingers, morph, ik, SIDE } = A;
    const v = Math.sin(t * 28) * A.env(t, 1.8, 0.3, 0.4);
    for (const s of ['L', 'R']) {
      arm(s, { palm: 0.2, hand: v * 0.6 }, k);
      fingers(s, 0.05, k);
      ik(s, 'raiz', [SIDE(s) * 0.19, 1.0, 0.18], k, null, [0, -0.6 + v * 0.3, 1]);
    }
    morph('pucker', 0.3 * k);
  }
};
