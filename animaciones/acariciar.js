// Se agacha y acaricia a la gata
export default {
  id: 'acariciar', e: '🐈', label: 'Acariciar a Miso', arms: 'R', dur: 4.0, cat: 'Casa', standing: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph, seg } = A;
    const b = seg(t, 0.1, 0.7) * (1 - seg(t, 3.3, 3.9));
    const caricia = Math.sin(t * 5) * b;
    leg('L', 1.2 * b, 2.3 * b, k); leg('R', 1.15 * b, 2.25 * b, k);
    rot('Waist', 0.5 * b, 0, 0, k); rot('Spine02', 0.15 * b, 0, 0, k); rot('Head', 0.2 * b, 0, 0, k);
    arm('R', { down: 1.2 - b * 0.1, fwd: 0.2 + b * 1.0 + caricia * 0.12, twist: -0.2, bend: 0.3, palm: 0.2, hand: -0.2 }, k);
    fingers('R', 0.15, k);
    morph('smile', 0.9 * b * k); morph('squint', 0.4 * b * k);
  }
};
