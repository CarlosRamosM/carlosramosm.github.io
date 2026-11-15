/**
 * Cada imagen del artículo es una vista de detalle de la hoja: lleva su rótulo,
 * su pie, y se abre a tamaño completo al pulsarla.
 * Sin JS la imagen se ve igual; lo único que se pierde es la ampliación.
 */
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const prose = document.querySelector(".prose");
const images = prose ? [...prose.querySelectorAll<HTMLImageElement>("img")] : [];

if (images.length) {
  const dialog = document.createElement("dialog");
  dialog.className = "plate";
  dialog.innerHTML = `
    <div class="plate__bar">
      <span class="label" data-plate-label></span>
      <button class="plate__close" type="button">
        <span class="label">Cerrar</span>
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor"
          stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
          <path d="M2 2l9 9M11 2l-9 9" />
        </svg>
      </button>
    </div>
    <img class="plate__img" alt="" />
    <p class="plate__cap" data-plate-cap></p>
  `;
  document.body.append(dialog);

  const plateImg = dialog.querySelector<HTMLImageElement>(".plate__img")!;
  const plateLabel = dialog.querySelector<HTMLElement>("[data-plate-label]")!;
  const plateCap = dialog.querySelector<HTMLElement>("[data-plate-cap]")!;
  let opener: HTMLElement | null = null;

  const open = (img: HTMLImageElement, label: string, trigger: HTMLElement) => {
    opener = trigger;
    plateImg.src = img.currentSrc || img.src;
    plateImg.alt = img.alt;
    plateLabel.textContent = label;
    plateCap.textContent = img.alt;
    dialog.showModal();
  };

  dialog.querySelector(".plate__close")!.addEventListener("click", () => dialog.close());
  // Pulsar fuera de la lámina la cierra.
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    opener?.focus();
    opener = null;
  });

  images.forEach((img, i) => {
    const label = `Detalle ${LETTERS[i % LETTERS.length]}`;

    const fig = document.createElement("figure");
    fig.className = "detail detail--plate";

    const head = document.createElement("div");
    head.className = "detail__head";
    head.innerHTML =
      `<span class="label">${label}</span><span class="label">Clic para ampliar</span>`;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "detail__zoom";
    btn.setAttribute("aria-label", `Ampliar ${label.toLowerCase()}`);

    const cap = document.createElement("figcaption");
    cap.className = "detail__cap";
    cap.textContent = img.alt;

    const host = img.parentElement;
    const target = host && host.tagName === "P" && host.childElementCount === 1 ? host : img;
    target.replaceWith(fig);
    btn.append(img);
    fig.append(head, btn, cap);

    btn.addEventListener("click", () => open(img, label, btn));
  });
}
