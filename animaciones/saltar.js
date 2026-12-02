// Salta
export default {
  id: 'saltar', e: '🦘', label: 'Saltar', dur: 1.7, cat: 'Movimiento', standing: true,
  fn(t, k, A) {
    const { arm, leg, rot, morph, seg, root } = A;
    const L = 'L', R = 'R';
    // agacharse 0–0.4, vuelo 0.4–0.95, aterrizar 0.95–1.4
    const crouch = seg(t, 0.05, 0.38) * (1 - seg(t, 0.38, 0.46)) + seg(t, 0.95, 1.05) * (1 - seg(t, 1.1, 1.55));
    const air = t > 0.42 && t < 1.0 ? Math.sin((t - 0.42) / 0.58 * Math.PI) : 0;
    leg(L, crouch * 0.55 + air * 0.25, crouch * 1.1 + air * 0.55, k);
    leg(R, crouch * 0.55 + air * 0.3, crouch * 1.1 + air * 0.6, k);
    rot('Spine02', crouch * 0.18 - air * 0.1, 0, 0, k);
    for (const s of [L, R]) arm(s, { down: 1.2 - air * 2.4 + crouch * 0.1, fwd: -crouch * 0.4 + air * 0.3, bendUp: air * 0.4, bend: 0.3 }, k);
    root.lift += air * 0.28 * k;
    morph('smile', 0.9 * k); morph('mouthOpen', air * 0.4 * k);
  }
};
