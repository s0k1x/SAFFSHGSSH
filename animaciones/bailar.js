// Baile con caderas y brazos
export default {
  id: 'bailar', e: '💃', label: 'Bailar', dur: 6.0, cat: 'Baile', standing: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph, ik, SIDE } = A;
    const b = Math.sin(t * 7.5), h = Math.sin(t * 3.75);
    rot('Pelvis', 0, h * 0.18, h * 0.1, k);
    rot('Waist', 0, -h * 0.2, -h * 0.12, k);
    rot('Head', 0, h * 0.15, -h * 0.1, k);
    const bend = (b * 0.5 + 0.5) * 0.22;
    leg('L', bend, bend * 2, k); leg('R', bend, bend * 2, k);
    for (const s of ['L', 'R']) {
      const lado = s === 'L' ? h : -h;
      arm(s, { palm: -0.4 }, k);
      // brazos al ritmo, alternando arriba y abajo, siempre por fuera del cuerpo
      ik(s, 'raiz', [SIDE(s) * (0.3 + lado * 0.06), 1.15 + lado * 0.22, 0.22], k, [SIDE(s) * 1, -0.6, -0.3]);
      fingers(s, 0.5, k);
    }
    morph('smile', 0.9 * k);
  }
};
