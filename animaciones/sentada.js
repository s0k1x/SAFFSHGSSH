// POSE: se sienta en el suelo con las piernas estiradas, apoyada en las manos
export default {
  id: 'sentada', e: '🪑', label: 'Sentarse', cat: 'Poses', pose: true,
  fn(k, t, A) {
    const { arm, fingers, leg, rot } = A;
    const sw = Math.sin(t * 0.9) * 0.05;
    leg('L', 1.5, 0.15 + Math.max(0, sw) * 2, k);
    leg('R', 1.48, 0.2 + Math.max(0, -sw) * 2, k);
    rot('Waist', -0.2, 0, 0, k); rot('Spine02', 0.08, 0, 0, k);
    rot('Head', 0.12, 0, 0, k);
    for (const s of ['L', 'R']) {
      arm(s, { down: 1.25, fwd: -0.55, twist: 0.3, bend: 0.05, hand: -0.9, palm: 0.2 }, A.armK(s) * k);
      fingers(s, 0.1, A.armK(s) * k);
    }
  }
};
