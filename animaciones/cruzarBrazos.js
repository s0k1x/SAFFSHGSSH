// Cruza los brazos sobre el pecho
export default {
  id: 'cruzarBrazos', e: '🙎', label: 'Brazos cruzados', dur: 3.5, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, ik, SIDE } = A;
    // cada mano sobre el brazo contrario
    arm('R', { palm: 0.2 }, k); arm('L', { palm: 0.2 }, k);
    ik('R', 'brazoL', [0, -0.02, 0.03], k, [-SIDE('R') * 0.4, -1, 0.6]);
    ik('L', 'brazoR', [0, -0.05, 0.06], k, [-SIDE('L') * 0.4, -1, 0.7]);
    fingers('R', 0.5, k); fingers('L', 0.5, k);
    rot('Head', 0.02, 0.1, 0.06, k);
    morph('pucker', 0.2 * k);
  }
};
