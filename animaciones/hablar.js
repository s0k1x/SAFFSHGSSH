// Habla moviendo boca y manos
export default {
  id: 'hablar', e: '💬', label: 'Hablar', dur: 5.0, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, talkMouth, ik, SIDE } = A;
    talkMouth(t, k);
    morph('browUp', Math.max(0, Math.sin(t * 2.1)) * 0.4 * k);
    rot('Head', Math.sin(t * 2.7) * 0.06, Math.sin(t * 1.3) * 0.12, Math.sin(t * 1.9) * 0.06, k);
    const g = Math.sin(t * 2.2) * 0.5 + 0.5;
    // manos que gesticulan delante del cuerpo (sin tocarlo)
    arm('R', { palm: 0.4 + g * 0.6 }, k); arm('L', { palm: 0.4 }, k);
    ik('R', 'raiz', [SIDE('R') * (0.16 + g * 0.06), 1.02 + g * 0.08, 0.2], k, null, [-SIDE('R') * 0.3, 0.3, 1]);
    ik('L', 'raiz', [SIDE('L') * (0.18 + (1 - g) * 0.04), 0.98 + (1 - g) * 0.05, 0.17], k, null, [-SIDE('L') * 0.3, 0.2, 1]);
    fingers('R', 0.2 + g * 0.2, k); fingers('L', 0.3, k);
  }
};
