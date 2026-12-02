// Choca los cinco con la cámara
export default {
  id: 'chocar', e: '🖐️', label: 'Choca esos cinco', arms: 'R', dur: 2.0, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, seg } = A;
    const hit = seg(t, 0.6, 0.8) * (1 - seg(t, 0.8, 1.2));
    arm('R', { down: 0.35, fwd: 0.95 + hit * 0.25, bendUp: 0.9 - hit * 0.4, palm: -1.4 }, k);
    fingers('R', -0.12, k);
    rot('Spine02', hit * 0.08, 0, 0, k);
    morph('smile', 0.95 * k); morph('squint', hit * 0.5 * k);
  }
};
