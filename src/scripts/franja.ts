/**
 * Franja horizontal en loop, con la velocidad gobernada por el mouse.
 *
 * En reposo desfila sola hacia la izquierda. Con el puntero encima, su posición
 * horizontal manda: en el centro la velocidad es cero y hacia los costados
 * acelera, invirtiendo el sentido en cada mitad. En touch se arrastra con el
 * dedo; una franja puede habilitar también el arrastre con el mouse.
 *
 * Requisitos del markup:
 * - `pista` tiene que contener el listado **duplicado**, para que el loop no
 *   tenga costura. Una copia sola tiene que ser más ancha que la pantalla, si
 *   no se llega a ver la misma tarjeta dos veces.
 * - `contenedor` recorta; se le agrega la clase `auto` sólo si el script toma
 *   el control, para que sin JS la franja quede arrastrable a mano en vez de
 *   inalcanzable.
 */
export type OpcionesFranja = {
  /** px/s del desfile automático, cuando nadie la toca */
  reposo?: number;
  /** px/s en los extremos, apuntando con el mouse */
  max?: number;
  /** Si devuelve true la franja se queda quieta (por ejemplo, con una tarjeta abierta). */
  frenada?: () => boolean;
  /** Permite recorrer la franja manteniendo el clic izquierdo y arrastrando. */
  arrastrarMouse?: boolean;
};

export function montarFranja(
  contenedor: HTMLElement,
  pista: HTMLElement,
  { reposo = 41, max = 240, frenada, arrastrarMouse = false }: OpcionesFranja = {},
) {
  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (sinMovimiento.matches && !arrastrarMouse) return;
  const automatico = !sinMovimiento.matches;

  /** null = el mouse no está encima */
  let velMouse: number | null = null;
  let anchoCopia = 0;
  let pos = 0;
  let vel = reposo;
  let marca = 0;
  let arrastrando = false;

  const medirCopia = () => {
    // La distancia entre ambas copias incluye el espacio tras la última tarjeta.
    const primera = pista.querySelector<HTMLElement>(':scope > :not([hidden])');
    const repetida = pista.querySelector<HTMLElement>(':scope > [aria-hidden="true"]:not([hidden])');
    anchoCopia = primera && repetida
      ? repetida.getBoundingClientRect().left - primera.getBoundingClientRect().left
      : pista.scrollWidth / 2;
  };
  medirCopia();
  // El ancho de cada copia puede cambiar al filtrar o redimensionar.
  new ResizeObserver(medirCopia).observe(pista);

  const aplicar = () => {
    if (anchoCopia <= 0) return;
    pos = ((pos % anchoCopia) + anchoCopia) % anchoCopia;
    pista.style.transform = `translateX(${-pos}px)`;
  };

  let pendiente = 0;
  const velObjetivo = () => {
    if (arrastrando) return 0;
    return velMouse ?? reposo;
  };

  const cuadro = (t: number) => {
    const dt = marca ? Math.min((t - marca) / 1000, 0.05) : 0;
    marca = t;

    // Una tarjeta interactiva bajo el puntero debe quedar quieta al hacer clic.
    if (pendiente !== 0) {
      const paso = Math.abs(pendiente) < 0.5 ? pendiente : pendiente * Math.min(1, dt * 16);
      pos += paso;
      pendiente -= paso;
      vel = 0;
    } else if (frenada?.()) vel = 0;
    else vel += (velObjetivo() - vel) * Math.min(1, dt * 9);
    pos += vel * dt;
    aplicar();

    requestAnimationFrame(cuadro);
  };

  if (automatico) {
    contenedor.classList.add('auto');
    requestAnimationFrame(cuadro);
  }

  contenedor.addEventListener('mousemove', (ev) => {
    if (arrastrando) return;
    const r = contenedor.getBoundingClientRect();
    if (!r.width) return;
    // -1 en el borde izquierdo, 0 en el centro, +1 en el derecho
    const desdeElCentro = ((ev.clientX - r.left) / r.width - 0.5) * 2;
    velMouse = desdeElCentro * max;
  });

  contenedor.addEventListener('mouseleave', () => (velMouse = null));

  // --- arrastre con el dedo o el mouse -------------------------------------
  // El clic normal sigue abriendo la tarjeta; sólo un desplazamiento real
  // captura el puntero y cancela el clic que el navegador generaría al soltar.
  let punteroActivo: number | null = null;
  let xInicial = 0;
  let posInicial = 0;
  let movio = false;

  contenedor.addEventListener(
    'pointerdown',
    (ev) => {
      if (punteroActivo !== null) return;
      if (ev.pointerType === 'mouse' && (!arrastrarMouse || ev.button !== 0)) return;
      pendiente = 0;
      punteroActivo = ev.pointerId;
      arrastrando = true;
      vel = 0;
      movio = false;
      xInicial = ev.clientX;
      posInicial = automatico ? pos : contenedor.scrollLeft;
    },
    { passive: true },
  );

  contenedor.addEventListener(
    'pointermove',
    (ev) => {
      if (ev.pointerId !== punteroActivo) return;
      const delta = ev.clientX - xInicial;
      if (!movio && Math.abs(delta) <= 6) return;
      if (!movio) {
        movio = true;
        contenedor.setPointerCapture(ev.pointerId);
        if (ev.pointerType === 'mouse') {
          contenedor.classList.add('arrastrando');
        }
      }
      if (ev.pointerType === 'mouse') ev.preventDefault();
      const destino = posInicial - delta * (ev.pointerType === 'mouse' ? 2 : 1);
      if (automatico) {
        pos = destino;
        aplicar();
      } else {
        contenedor.scrollLeft = destino;
      }
    },
  );

  const soltar = (ev: PointerEvent) => {
    if (ev.pointerId !== punteroActivo) return;
    punteroActivo = null;
    arrastrando = false;
    if (ev.type === 'pointercancel') movio = false;
    contenedor.classList.remove('arrastrando');
    if (contenedor.hasPointerCapture(ev.pointerId)) contenedor.releasePointerCapture(ev.pointerId);
  };
  contenedor.addEventListener('pointerup', soltar, { passive: true });
  contenedor.addEventListener('pointercancel', soltar, { passive: true });

  if (arrastrarMouse) {
    contenedor.addEventListener('dragstart', (ev) => ev.preventDefault());
    contenedor.addEventListener('click', (ev) => {
      if (!movio) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      movio = false;
    }, true);
  }
  if (automatico && arrastrarMouse) {
    pista.addEventListener('focusin', ev => {
      if (!(ev.target instanceof HTMLElement) || !ev.target.matches(':focus-visible')) return;
      const tarjeta = ev.target.closest('li');
      if (!tarjeta || !pista.contains(tarjeta)) return;
      pendiente = 0;
      pos = tarjeta.getBoundingClientRect().left - pista.getBoundingClientRect().left;
      contenedor.scrollLeft = 0;
      aplicar();
    });
  }

  return {
    reiniciar() {
      pos = pendiente = 0;
      movio = false;
      velMouse = null;
      contenedor.scrollLeft = 0;
      medirCopia();
      if (automatico) aplicar();
    },
    desplazar(sentido: number) {
      const tarjeta = pista.querySelector<HTMLElement>(':scope > :not([hidden])');
      if (!tarjeta) return;
      const avance = sentido * (tarjeta.getBoundingClientRect().width + parseFloat(getComputedStyle(pista).columnGap));
      if (automatico) {
        const distancia = Math.abs(avance);
        pendiente = Math.round((pos + pendiente) / distancia) * distancia + avance - pos;
      }
      else {
        const limite = contenedor.scrollWidth - contenedor.clientWidth;
        const x = contenedor.scrollLeft;
        contenedor.scrollLeft = sentido > 0 && x >= limite - 1 ? 0 : sentido < 0 && x <= 1 ? limite : x + avance;
      }
    },
  };
}
