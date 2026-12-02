// Se estira con los brazos arriba
export default {
  id: 'estirar', e: '🙆', label: 'Estirarse', dur: 3.8, cat: 'Movimiento',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, seg, root } = A;
    const L = 'L', R = 'R';
    for (const s of [L, R]) arm(s, { down: -1.3, fwd: 0.1, bendUp: 0.6 }, k);
    fingers(L, -0.15, k); fingers(R, -0.15, k);
    rot('Spine02', -0.15, 0, 0, k); rot('Spine01', -0.08, 0, 0, k);
    rot('Head', -0.25, 0, 0, k);
    root.lift += 0.03 * k * seg(t, 0.6, 1.4);
    morph('blinkL', 0.95 * k); morph('blinkR', 0.95 * k); morph('mouthOpen', 0.5 * k);
    rot('JawRoot', 0.15, 0, 0, k);
  }
};
