// Sonrisa grande con la cabeza ladeada
export default {
  id: 'sonreir', e: '😊', label: 'Sonreír', arms: false, dur: 2.6, cat: 'Emociones',
  fn(t, k, A) {
    const { rot, morph } = A;
    rot('Head', 0.04, 0.05, -0.16, k);
    morph('smile', 1 * k); morph('squint', 0.35 * k); morph('browUp', 0.25 * k);
  }
};
