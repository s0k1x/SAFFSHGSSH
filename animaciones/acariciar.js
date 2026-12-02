// Se agacha y acaricia a la gata
export default {
  id: 'acariciar', e: '🐈', label: 'Acariciar a Miso', arms: 'R', dur: 4.0, cat: 'Casa', standing: true,
  fn(t, k, A) {
    const { fingers, leg, rot, arm, morph, seg, ik, SIDE } = A;
    const b = seg(t, 0.1, 0.7) * (1 - seg(t, 3.3, 3.9));
    const caricia = Math.sin(t * 5);
    leg('L', 1.2 * b, 2.3 * b, k); leg('R', 1.15 * b, 2.25 * b, k);
    rot('Waist', 0.5 * b, 0, 0, k); rot('Spine02', 0.15 * b, 0, 0, k); rot('Head', 0.2 * b, 0, 0, k);
    arm('R', { palm: 0.2, hand: -0.3 }, k);
    fingers('R', 0.15, k);
    // la mano baja hasta el lomo de la gata (a unos 25 cm del suelo, delante)
    ik('R', 'raiz', [-SIDE('R') * 0.06 + caricia * 0.05, 0.27, 0.5], k * b, [SIDE('R') * 0.8, 0.2, -1]);
    morph('smile', 0.9 * b * k); morph('squint', 0.4 * b * k);
  }
};
