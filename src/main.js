import { gsap } from 'gsap';
import './motor/motor.css';
import './tema.css';
import { iniciar } from './motor/motor.js';
import { crearSonido } from './motor/sonido.js';
import { T, turnero } from './config.js';
import { iniciarTasacion } from './extra.js';

const PRE = {
  hero:  { camZ: 30, camY: 7, orbita: 0.7, lookY: 3.4, offX: -0.2, offY: 0, tilt: 0, luz: 0.3, ring: 0, pins: 0, glow: 0.5, warm: 0, torre: 0.35, bloom: 1 },
  t1:    { camZ: 17, camY: 3, orbita: 0.25, lookY: 4.5, offX: -0.22, offY: 0, tilt: 0, luz: 0.8, ring: 0, pins: 0, glow: 0.7, warm: 0.5, torre: 1, bloom: 1 },
  t2:    { camZ: 44, camY: 28, orbita: 1.1, lookY: 0, offX: -0.18, offY: 0, tilt: 0, luz: 0.6, ring: 0.7, pins: 0.2, glow: 0.6, warm: 0.2, torre: 1, bloom: 0.9 },
  t3:    { camZ: 36, camY: 18, orbita: 1.7, lookY: 1, offX: -0.2, offY: 0, tilt: 0, luz: 0.7, ring: 0.9, pins: 1, glow: 0.8, warm: 0.4, torre: 1, bloom: 1 },
  t4:    { camZ: 26, camY: 6, orbita: 2.3, lookY: 4, offX: -0.22, offY: 0, tilt: 0, luz: 1.5, ring: 0, pins: 0, glow: 1, warm: 1, torre: 1, bloom: 1.1 },
  fuera: { camZ: 40, camY: 12, orbita: 2.6, lookY: 3, offX: -0.3, offY: 0, tilt: 0, luz: 1.2, ring: 0, pins: 0, glow: 0.5, warm: 0.8, torre: 1, bloom: 0.8 },
};
const sonido = crearSonido({});
iniciar({
  clave: 'riera', T, turnero, PRE, sonido,
  escena: () => import('./scene.js'),
  camEntrada: 60, volverA: 't4', apagarEn: '#oficio',
  fases: [['Visita', '48 hs'], ['Comparables', '10 cuadras'], ['Informe', '5 días'], ['Decidís vos', 'sin exclusividad']],
  duraciones: [2.2, 1.8, 1.6, 2.2],
  encender(escena, g, quieto) {
    const S = escena.S;
    if (quieto) { S.ignite = 1; escena.dibujar(0); return g.timeline(); }
    return g.timeline().to(S, { ignite: 1, duration: 1.8, ease: 'power2.inOut' });
  },
  intro: {
    colores: ['#E29A63', '#8FB59A'],
    html: `<div class="intro__caja">
      <svg class="intro__dibujo" viewBox="0 0 320 120" aria-hidden="true" focusable="false">
        <path class="d" d="M20 100H300"/>
        <path class="d s r" d="M70 100V50L110 24L150 50V100"/><path class="d s b" d="M180 100V30H236V100"/><path class="d s r" d="M250 100V60H282V100"/>
      </svg>
      <p class="intro__marca">Riera<small>Propiedades</small></p>
      <p class="intro__cuenta"><span id="intro-n">0</span>%</p>
      <button type="button" class="golpe intro__entrar" disabled>Entrar</button>
    </div>`,
  },
  modulos: [iniciarTasacion],
});
