// Habla moviendo boca y manos
export default {
  id: 'hablar', e: '💬', label: 'Hablar', dur: 5.0, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, talkMouth } = A;
    const L = 'L', R = 'R';
    talkMouth(t, k);
    morph('browUp', Math.max(0, Math.sin(t * 2.1)) * 0.4 * k);
    rot('Head', Math.sin(t * 2.7) * 0.06, Math.sin(t * 1.3) * 0.12, Math.sin(t * 1.9) * 0.06, k);
    const g = Math.sin(t * 2.2) * 0.5 + 0.5;
    arm(R, { down: 1.3, fwd: 0.35 + g * 0.2, bend: 1.3 + g * 0.3, palm: 0.4 + g * 0.6 }, k);
    arm(L, { down: 1.35, fwd: 0.2 + (1 - g) * 0.15, bend: 0.9 + (1 - g) * 0.4, palm: 0.4 }, k);
    fingers(R, 0.2 + g * 0.2, k);
  }
};
