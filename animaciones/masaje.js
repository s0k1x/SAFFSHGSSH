// Masaje corporal suave (pechos, caderas y muslos)
export default {
  id: 'masaje', e: '💆', label: 'Masaje', dur: 8.0, cat: 'Poses', standing: true,
  fn(t, k, A) {
    const { arm, fingers, leg, rot, morph } = A;
    const L = 'L', R = 'R';
    const wave = Math.sin(t * 2.2);
    const slow = Math.sin(t * 1.1);

    // Cuerpo se balancea un poco
    rot('Pelvis', 0, slow * 0.06, 0, k);
    rot('Waist', 0.08 + slow * 0.04, 0, 0, k);
    rot('Spine02', 0.05, 0, 0, k);
    rot('Head', 0.12 + slow * 0.05, 0.1, 0, k);

    // Piernas ligeramente abiertas
    leg(L, 0.15, 0.35, k);
    leg(R, 0.18, 0.4, k);

    // Mano derecha en pecho / pezón
    arm(R, {
      down: 0.35 + wave * 0.08,
      fwd: 0.55 + Math.sin(t * 3.5) * 0.12,
      bend: 1.15,
      twist: -0.4,
      palm: -0.6,
      hand: 0.15
    }, k);
    fingers(R, 0.4 + Math.sin(t * 4.2) * 0.25, k);

    // Mano izquierda baja hacia cadera / nalga
    arm(L, {
      down: 1.05 + Math.sin(t * 2.8) * 0.1,
      fwd: 0.25,
      bend: 0.9,
      twist: 0.35,
      palm: 0.3,
      hand: -0.2
    }, k);
    fingers(L, 0.35, k);

    // Expresión de placer suave
    morph('smile', 0.75 * k);
    morph('squint', 0.35 * k);
    morph('browUp', 0.2 * k);
  }
};
