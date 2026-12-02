// Cruza los brazos sobre el pecho
export default {
  id: 'cruzarBrazos', e: '🙎', label: 'Brazos cruzados', dur: 3.5, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, ik, SIDE } = A;
    // cada mano sobre el brazo contrario
    arm('R', { palm: 0.2 }, k); arm('L', { palm: 0.2 }, k);
    // cada mano sobre el brazo contrario, a la altura del codo
    ik('R', 'pecho', [SIDE('L') * 0.15, -0.1, 0.02], k, [SIDE('R') * 0.8, -0.6, 0.6], [SIDE('L'), 0, 0.2]);
    ik('L', 'pecho', [SIDE('R') * 0.15, -0.07, 0.07], k, [SIDE('L') * 0.8, -0.6, 0.7], [SIDE('R'), 0, 0.2]);
    fingers('R', 0.5, k); fingers('L', 0.5, k);
    rot('Head', 0.02, 0.1, 0.06, k);
    morph('pucker', 0.2 * k);
  }
};
