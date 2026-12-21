// La nieve: una capa ligera de puntos en OGL (un solo draw call, la caída se calcula en el
// vertex shader), pintada en el reloj de GSAP. No arranca con movimiento reducido, con
// ahorro de datos ni sin WebGL: la página está completa sin ella.
import { gsap } from 'gsap';
import { isMobile, scrollState } from '../engine';
import { lona } from './lona';
import { idle } from './idle';

const vertex = /* glsl */ `
attribute vec3 position; // x, y en 0..1; z = profundidad
attribute vec3 random;
uniform float uTime;
uniform float uScroll;
uniform float uWind;
uniform float uDpr;
uniform float uAmount;
varying float vAlpha;
void main() {
  float depth = position.z;
  float fall = mix(0.018, 0.075, depth) * (0.6 + random.y * 0.8);
  float y = fract(position.y - uTime * fall + uScroll * mix(0.08, 0.4, depth));
  float sway = sin(uTime * 0.35 * (0.5 + random.x) + random.z * 6.2831) * 0.012 * (0.4 + depth);
  float x = fract(position.x + sway + uWind * depth * 0.06);
  gl_Position = vec4(x * 2.0 - 1.0, y * 2.0 - 1.0, 0.0, 1.0);
  gl_PointSize = mix(1.4, 6.0, depth * depth) * (0.7 + random.x * 0.6) * uDpr;
  vAlpha = mix(0.22, 0.85, depth) * uAmount;
}`;

const fragment = /* glsl */ `
precision mediump float;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.12, d) * vAlpha;
  gl_FragColor = vec4(vec3(0.933, 0.965, 1.0) * a, a); // ink, premultiplicado
}`;

// Los copos son puntos difuminados: el lienzo se pinta a tres cuartos de la resolución de la
// pantalla (un 44 % menos de píxeles que componer en cada fotograma) y no se nota en el copo.
const ESCALA = 0.75;

let started = false;
// Un tick del reloj de GSAP (sin rAF propio): entre paso y paso del arranque se pinta un fotograma.
const tick = () => new Promise<void>((r) => { gsap.delayedCall(0, () => r()); });

export async function startNieve() {
  if (started) return;
  const host = document.getElementById('gl');
  if (!host) return;
  started = true;

  // Ronda 23: el arranque iba en una sola tarea de 150-195 ms (portada en frío, GPU real): crear el
  // contexto, compilar y enlazar los shaders y montar la malla. Va en pasos, uno por tick del reloj de
  // GSAP, y la compilación no bloquea: con KHR_parallel_shader_compile se lanza el enlazado y se
  // pregunta en cada tick si ha acabado (COMPLETION_STATUS_KHR); después OGL enlaza los mismos
  // fuentes y el driver ya tiene el programa (ANGLE guarda los programas enlazados).
  const { Renderer, Geometry, Program, Mesh } = await import('ogl');
  await tick();
  let renderer: InstanceType<typeof Renderer>;
  try {
    renderer = new Renderer({ dpr: Math.min(devicePixelRatio, 2) * ESCALA, alpha: true, antialias: false, premultipliedAlpha: true, depth: false });
  } catch {
    return; // sin WebGL
  }
  const gl = renderer.gl;
  await tick();
  const paralelo = gl.getExtension('KHR_parallel_shader_compile') as { COMPLETION_STATUS_KHR: number } | null;
  if (paralelo) {
    const sombreador = (tipo: number, fuente: string) => { const s = gl.createShader(tipo)!; gl.shaderSource(s, fuente); gl.compileShader(s); return s; };
    const vs = sombreador(gl.VERTEX_SHADER, vertex), fs = sombreador(gl.FRAGMENT_SHADER, fragment);
    const previo = gl.createProgram()!;
    gl.attachShader(previo, vs); gl.attachShader(previo, fs); gl.linkProgram(previo); gl.flush();
    // No se pregunta enseguida: la pregunta es síncrona con el proceso de la GPU y, si aún compila,
    // espera a que acabe (131 ms en un solo tick). Tras 0,4 s ya ha acabado y la respuesta es inmediata.
    const desde = performance.now();
    while (performance.now() - desde < 400) await tick();
    for (let n = 0; n < 120 && !gl.getProgramParameter(previo, paralelo.COMPLETION_STATUS_KHR); n++) await tick();
    gl.deleteProgram(previo); gl.deleteShader(vs); gl.deleteShader(fs);
    await tick();
  }

  const count = isMobile() ? 110 : 240;
  const position = new Float32Array(count * 3);
  const random = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) { position[i] = Math.random(); random[i] = Math.random(); }

  const uniforms = {
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uWind: { value: 0 },
    uDpr: { value: renderer.dpr },
    uAmount: { value: 1 },
  };
  const program = new Program(gl, { vertex, fragment, uniforms, transparent: true, depthTest: false, depthWrite: false });
  const mesh = new Mesh(gl, { mode: gl.POINTS, geometry: new Geometry(gl, { position: { size: 3, data: position }, random: { size: 3, data: random } }), program });
  await tick();
  // El lienzo entra en la página con el programa ya listo: su primer fotograma solo dibuja.
  gl.canvas.classList.add('gl-canvas');
  gl.canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(gl.canvas);
  document.documentElement.classList.add('gl-on');

  // El lienzo mide lo que mide #gl, que en el móvil es el alto mayor de la pantalla (100lvh):
  // cuando la barra del navegador se esconde al hacer scroll no se rehace el lienzo ni cambia
  // la escala de la nevada (antes se rehacía en cada cambio de alto, a mitad de gesto).
  let movil = isMobile();
  let vw = 0;
  let vh = 0;
  const resize = () => {
    const w = host.clientWidth || innerWidth;
    const h = host.clientHeight || innerHeight;
    if (w === vw && h === vh) return;
    vw = w; vh = h; movil = isMobile();
    renderer.setSize(w, h);
  };
  resize();
  addEventListener('resize', resize);

  let ultimo = -Infinity;
  gsap.ticker.add((t) => {
    if (document.hidden || idle.paused) return;
    const s = scrollState();
    // Tras la rotura en móvil la nevada de fondo basta a 30 fps.
    if (movil && s.y > 2.6 * vh && t - ultimo < 0.032) return;
    ultimo = t;
    uniforms.uTime.value = idle.t;
    uniforms.uScroll.value = s.y / vh;
    uniforms.uWind.value = idle.x;
    // Nevada cerrada en la portada; al soltarse el hielo afloja y deja leer el resto.
    const below = gsap.utils.clamp(0, 1, (s.y / vh - 2.6) / 1.2);
    uniforms.uAmount.value = 1 - 0.25 * lona.open - 0.3 * below;
    renderer.render({ scene: mesh });
  });
}
