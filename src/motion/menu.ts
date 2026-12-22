// El menú del teléfono (Menu.astro). Un botón con aria-expanded abre la placa; mientras está abierta la página no se mueve,
// lo de detrás es inerte y el foco da la vuelta por la cabecera, los enlaces y la compra. La cierran Escape, pulsar fuera,
// un enlace y girar el teléfono a un ancho sin botón. El dibujo (la placa que baja) es una transición de site.css.
import { gsap } from 'gsap';
import { bloqueaScroll, onPage } from '../engine';

export function startMenu() {
  onPage(() => {
    const boton = document.querySelector<HTMLButtonElement>('button[data-menu-boton]'), panel = document.querySelector<HTMLElement>('[data-menu]');
    const velo = document.querySelector<HTMLElement>('[data-menu-velo]');
    if (!boton || !panel || !velo) return;
    const html = document.documentElement;
    const detras = () => document.querySelectorAll<HTMLElement>('.skip-link, .main__capa, .pie');
    let abierto = false;
    const pon = (v: boolean) => {
      abierto = v;
      html.classList.toggle('menu-abierto', v);
      boton.setAttribute('aria-expanded', String(v));
      detras().forEach((e) => { e.inert = v; });
      bloqueaScroll(v);
    };
    const cierra = (devuelve = true) => { if (!abierto) return; pon(false); if (devuelve) boton.focus({ preventScroll: true }); };
    const paradas = () => [...document.querySelectorAll<HTMLElement>('.cabecera .marca, button[data-menu-boton], [data-menu] a, .ambiente, .cabecera__der a, .barra-movil a')]
      .filter((e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[inert]'));
    const pulsa = (e: MouseEvent) => {
      if (abierto) return cierra();
      pon(true);
      // Con el teclado, al primer enlace; con el dedo, el foco se queda en el botón.
      // Un fotograma después: con movimiento reducido la placa aún no se puede enfocar en el del clic.
      if (e.detail === 0) gsap.delayedCall(0.03, () => { if (abierto && document.activeElement === boton) panel.querySelector<HTMLElement>('a')?.focus({ preventScroll: true }); });
    };
    const tecla = (e: KeyboardEvent) => {
      if (!abierto) return;
      if (e.key === 'Escape') { e.preventDefault(); return cierra(); }
      if (e.key !== 'Tab') return;
      const f = paradas(), i = f.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus();
    };
    // En la captura: cuando el router y el viaje del ancla (scroll.ts) atienden el clic, la página ya se puede mover.
    const clic = (e: MouseEvent) => {
      if (!abierto) return;
      const t = e.target as Element;
      if (t.closest('button[data-menu-boton], .ambiente')) return;
      if (t.closest('a')) return cierra(false);
      if (!t.closest('.menu__placa')) cierra();
    };
    const mq = matchMedia('(max-width: 767px), (max-height: 500px)');
    const cambia = () => { if (!mq.matches) cierra(false); };
    const atras = () => cierra(false);
    boton.addEventListener('click', pulsa);
    document.addEventListener('keydown', tecla);
    document.addEventListener('click', clic, true);
    window.addEventListener('popstate', atras);
    mq.addEventListener('change', cambia);
    return () => {
      cierra(false);
      boton.removeEventListener('click', pulsa);
      document.removeEventListener('keydown', tecla);
      document.removeEventListener('click', clic, true);
      window.removeEventListener('popstate', atras);
      mq.removeEventListener('change', cambia);
    };
  });
}
