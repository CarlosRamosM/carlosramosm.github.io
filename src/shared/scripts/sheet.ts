/**
 * La hoja se traza mientras se lee.
 * - Cada zona se dibuja de izquierda a derecha, como un plotter.
 * - Las puntas de flecha de las cotas aterrizan al final.
 * - Las cifras suben hasta su valor.
 * - El rail del cajetín nombra la zona en pantalla y avanza la revisión.
 * Sin JS, todo queda visible: la clase solo se añade aquí.
 */
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* --- Trazado ---
   Se observa la ZONA, nunca el elemento recortado: Chrome calcula el rect de
   interseccion despues del clip-path del propio target, asi que un elemento
   recortado a cero nunca vuelve a entrar en pantalla por si mismo. */
const groups = [...document.querySelectorAll<HTMLElement>("[data-zone], [data-draw-group]")];
const anyDraw = document.querySelector("[data-draw]");
if (groups.length && anyDraw && !reduced) {
  document.documentElement.classList.add("js-draw");
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const g = e.target as HTMLElement;
        g.querySelectorAll<HTMLElement>("[data-draw]").forEach((el, i) => {
          el.style.transitionDelay = `${i * 90}ms`;
        });
        g.classList.add("is-in");
        io.unobserve(g);
      }
    },
    { rootMargin: "240px 0px 240px 0px", threshold: 0 },
  );
  groups.forEach((g) => io.observe(g));
}

/* --- Cifras --- */
const counters = [...document.querySelectorAll<HTMLElement>("[data-count]")];
if (counters.length) {
  const run = (el: HTMLElement) => {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) return;
    if (reduced) {
      el.textContent = String(target);
      return;
    }
    const dur = 900;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        run(e.target as HTMLElement);
        io.unobserve(e.target);
      }
    },
    { threshold: 0.6 },
  );
  counters.forEach((c) => io.observe(c));
}

/* --- Rail del cajetín ---
   El rail nombra la zona que se está leyendo. La REVISIÓN no se mueve: es la
   revisión emitida de la hoja y tiene que coincidir con la del cajetín del
   pie. Lo que "se revisa mientras se lee" es el trazado de cada zona. */
const zoneEl = document.querySelector<HTMLElement>("[data-rail-zone]");
const marks = [...document.querySelectorAll<HTMLElement>("[data-zone]")];
if (zoneEl && marks.length) {
  let active = "";
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const name = (e.target as HTMLElement).dataset.zone!;
        if (name === active) continue;
        active = name;
        zoneEl.textContent = name;
      }
    },
    { rootMargin: "-45% 0px -45% 0px" },
  );
  marks.forEach((m) => io.observe(m));
}
