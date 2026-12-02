// Friega los platos
export default {
  id: 'fregar', e: '🧽', label: 'Fregar', dur: 4.0, cat: 'Casa',
  fn(t, k, A) {
    const { arm, fingers, rot, ik, SIDE } = A;
    const v = Math.sin(t * 9);
    for (const s of ['L', 'R']) {
      arm(s, { palm: 0.4 }, k);
      fingers(s, 0.45, k);
      // manos dentro del fregadero, a la altura de la encimera
      ik(s, 'raiz', [SIDE(s) * (0.11 + (s === 'R' ? v : -v * 0.5) * 0.04), 0.93, 0.3 + (s === 'R' ? v * 0.03 : 0)], k, null, [0, -0.4, 1]);
    }
    rot('Spine02', 0.18, 0, 0, k); rot('Head', 0.4, 0, 0, k);
  }
};
