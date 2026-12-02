// Se tapa los ojos y los destapa (¡cucú!)
export default {
  id: 'taparOjos', e: '🙈', label: 'Taparse los ojos', dur: 2.8, cat: 'Gestos',
  fn(t, k, A) {
    const { arm, fingers, rot, morph, seg } = A;
    const tapa = seg(t, 0.2, 0.6) * (1 - seg(t, 1.8, 2.2));
    for (const s of ['L', 'R']) {
      arm(s, { down: 1.2, fwd: 0.95, twist: -0.45, bend: 2.35, palm: -1.2, hand: -0.2 }, k * tapa);
      arm(s, { down: 1.2, fwd: 0.14, bend: 0.18, twist: 0.15, palm: 0.15 }, k * (1 - tapa));
      fingers(s, 0.1, k);
    }
    rot('Head', 0.12 * tapa, 0, 0, k);
    morph('smile', (0.5 + (1 - tapa) * 0.5) * k); morph('mouthOpen', (1 - tapa) * seg(t, 1.9, 2.1) * 0.4 * k);
  }
};
