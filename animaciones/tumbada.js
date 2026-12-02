// POSE: tumbada boca arriba (en la cama). index.html gira todo el cuerpo
// mientras dura esta pose (lie: true).
export default {
  id: 'tumbada', e: '🛏️', label: 'Tumbada', cat: 'Poses', pose: true, lie: true,
  fn(k, t, A) {
    const { arm, fingers, leg, rot } = A;
    const br = Math.sin(t * 1.1) * 0.02;
    leg('L', 0.05, 0.1, k); leg('R', 0.08, 0.18, k);
    rot('Spine02', -br, 0, 0, k);
    rot('Head', 0.1, 0.25, 0.05, k);
    for (const s of ['L', 'R']) {
      arm(s, { down: 1.3, fwd: 0.1, twist: 0.2, bend: 0.25, palm: 0.4 }, A.armK(s) * k);
      fingers(s, 0.3, A.armK(s) * k);
    }
  }
};
