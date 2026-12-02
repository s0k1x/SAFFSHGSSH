// Render realista: shader de piel + post-procesado con niveles de calidad.
//
//  - Piel: dispersión subsuperficial aproximada (la luz "se cuela" bajo la piel
//    en los bordes de sombra, con tono rojizo) y translucidez a contraluz.
//  - Post: oclusión ambiental (GTAO), bloom suave, antialiasing SMAA y un pase
//    final de color (contraste, calidez, viñeta y grano de película).
//  - Calidad: 'baja' (sin post), 'media' (bloom + color), 'alta' (todo).

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

// ---------- piel con dispersión subsuperficial ----------
const SSS_CHUNK = THREE.ShaderChunk.lights_physical_pars_fragment.replace(
  'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );',
  `reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  #ifdef SKIN_SSS
  {
    float nl = dot( geometryNormal, directLight.direction );
    float wrapNL = saturate( ( nl + 0.55 ) / 1.55 );
    float scatter = max( wrapNL - dotNL, 0.0 );
    reflectedLight.directDiffuse += scatter * directLight.color * material.diffuseColor * vec3( 0.85, 0.28, 0.2 ) * 0.9;
    float back = pow( saturate( dot( geometryViewDir, -directLight.direction ) ), 4.0 ) * saturate( -nl + 0.3 ) * 0.35;
    reflectedLight.directDiffuse += back * directLight.color * vec3( 1.0, 0.32, 0.22 ) * material.diffuseColor;
  }
  #endif`);

export function pielRealista(mat) {
  mat.defines = { ...(mat.defines || {}), SKIN_SSS: '' };
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => {
    prev && prev(sh, r);
    sh.fragmentShader = sh.fragmentShader.replace('#include <lights_physical_pars_fragment>', SSS_CHUNK);
  };
  mat.customProgramCacheKey = () => 'piel-sss';
  mat.needsUpdate = true;
}

// ---------- pase final de color ----------
const GradeShader = {
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uGrain: { value: 0.035 }, uVignette: { value: 0.32 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uTime, uGrain, uVignette; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + uTime) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec3 col = c.rgb;
      // contraste suave en curva S y un toque cálido en medios tonos
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.18);
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col += vec3(0.018, 0.006, -0.012) * (1.0 - abs(l - 0.5) * 2.0);
      col = mix(vec3(l), col, 1.06);                         // saturación ligera
      float d = distance(vUv, vec2(0.5));
      col *= 1.0 - uVignette * smoothstep(0.35, 0.85, d);     // viñeta
      col += (hash(vUv * 1000.0) - 0.5) * uGrain;            // grano de película
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), c.a);
    }`
};

// fondo degradado (el post-procesado necesita un fondo opaco)
function fondoDegradado() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(256, 180, 10, 256, 220, 420);
  gr.addColorStop(0, '#3a2230'); gr.addColorStop(0.45, '#1b1117'); gr.addColorStop(1, '#0a0709');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function crearRender(renderer, scene, camera, { movil = false } = {}) {
  let calidad = localStorage.getItem('aikoCalidad') || (movil ? 'media' : 'alta');
  let composer = null, grade = null, gtao = null;
  const fondo = fondoDegradado();

  function construir() {
    const w = innerWidth, h = innerHeight;
    composer && composer.dispose && composer.dispose();
    composer = null; gtao = null;
    const dpr = Math.min(devicePixelRatio, calidad === 'alta' ? 2 : calidad === 'media' ? 1.5 : 1.25);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h);
    if (calidad === 'baja') { scene.background = null; return; }
    scene.background = fondo;
    composer = new EffectComposer(renderer);
    composer.setPixelRatio(dpr);
    composer.setSize(w, h);
    composer.addPass(new RenderPass(scene, camera));
    if (calidad === 'alta') {
      gtao = new GTAOPass(scene, camera, w, h);
      gtao.output = GTAOPass.OUTPUT.Default;
      gtao.blendIntensity = 0.85;
      gtao.updateGtaoMaterial({ radius: 0.35, distanceExponent: 1.5, thickness: 1.2, scale: 1.0, samples: 12 });
      gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
      composer.addPass(gtao);
    }
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), 0.22, 0.5, 0.88));
    composer.addPass(new OutputPass());
    grade = new ShaderPass(GradeShader);
    composer.addPass(grade);
    if (calidad === 'alta') composer.addPass(new SMAAPass(w * dpr, h * dpr));
  }
  construir();

  return {
    get calidad() { return calidad; },
    setCalidad(q) { calidad = q; localStorage.setItem('aikoCalidad', q); construir(); },
    setSize() { construir(); },
    render(time) {
      if (!composer) { renderer.render(scene, camera); return; }
      if (grade) grade.uniforms.uTime.value = time % 10;
      composer.render();
    }
  };
}
