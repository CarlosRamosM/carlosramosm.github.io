// Astro deja los bloques ```mermaid como <pre><code class="language-mermaid">
// (ver astro.config.mjs). En esta hoja cada diagrama es una vista de detalle.
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const blocks = [...document.querySelectorAll<HTMLElement>("pre:has(> code.language-mermaid)")].map(
  (pre, i) => {
    const fig = document.createElement("figure");
    fig.className = "detail";

    const head = document.createElement("div");
    head.className = "detail__head";
    head.innerHTML =
      `<span class="label">Detalle ${LETTERS[i % LETTERS.length]}</span>` +
      `<span class="label">Esc 2:1</span>`;

    const el = document.createElement("div");
    el.className = "mermaid";
    el.dataset.src = pre.textContent ?? "";
    el.id = `mermaid-${i}`;

    fig.append(head, el);
    pre.replaceWith(fig);
    return el;
  },
);

/** Lee un token de la hoja para que el diagrama viva en la misma tinta. */
const token = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

async function draw() {
  if (!blocks.length) return;
  // mermaid pesa; no se descarga en artículos que no lo usan.
  const { default: mermaid } = await import("mermaid");
  const ink = token("--ink");
  const paper = token("--paper-2");
  const line = token("--line");
  const field = token("--field");
  const fieldInk = token("--field-ink");
  const rev = token("--rev");

  mermaid.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    fontFamily: token("--font-ui") || "sans-serif",
    themeVariables: {
      background: paper,
      primaryColor: paper,
      primaryTextColor: ink,
      primaryBorderColor: ink,
      secondaryColor: field,
      secondaryTextColor: fieldInk,
      secondaryBorderColor: field,
      tertiaryColor: paper,
      tertiaryTextColor: ink,
      tertiaryBorderColor: line,
      lineColor: ink,
      textColor: ink,
      mainBkg: paper,
      nodeBorder: ink,
      clusterBkg: "transparent",
      clusterBorder: line,
      edgeLabelBackground: paper,
      titleColor: ink,
      noteBkgColor: paper,
      noteTextColor: ink,
      noteBorderColor: rev,
      actorBkg: paper,
      actorBorder: ink,
      actorTextColor: ink,
      signalColor: ink,
      signalTextColor: ink,
      labelBoxBkgColor: paper,
      labelBoxBorderColor: ink,
      labelTextColor: ink,
      loopTextColor: ink,
    },
    theme: "base",
    flowchart: { curve: "linear", htmlLabels: true },
  });

  for (const el of blocks) {
    const { svg } = await mermaid.render(`${el.id}-svg`, el.dataset.src!);
    el.innerHTML = svg;
  }
}

draw();
document.addEventListener("themechange", draw);
