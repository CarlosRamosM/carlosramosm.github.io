import { getCollection, type CollectionEntry } from "astro:content";

/**
 * Una sola fuente para cada cifra que aparece en la hoja.
 * El cajetín, el rail, la tabla de revisiones, la nota de portada y el índice
 * de notas leen todos de aquí, para que dos cifras de la misma hoja no puedan
 * contradecirse.
 */
export type Revision = { n: string; date: string; desc: string; href?: string };

const pad = (n: number) => String(n).padStart(2, "0");

/** Fecha en notación de plano: DD.MM.AAAA. */
export const dimDate = (d: Date) =>
  `${pad(d.getUTCDate())}.${pad(d.getUTCMonth() + 1)}.${d.getUTCFullYear()}`;

/** Una cota que no se conoce se dibuja como desconocida; no se inventa. */
export const dimDateYearOnly = (year: number) => `··.··.${year}`;

const CAREER_START = 2006;

export async function sheetMeta() {
  // De la más antigua a la más nueva: la revisión 01 es la primera nota.
  const posts = (await getCollection("blog")).sort((a, b) => +a.data.date - +b.data.date);
  const revById = new Map(posts.map((p, i) => [p.id, pad(i + 1)]));

  /** Revisión emitida del juego de hojas: idéntica en todas. */
  const rev = pad(posts.length);

  const revisions: Revision[] = [
    ...[...posts].reverse().map((p) => ({
      n: revById.get(p.id)!,
      date: dimDate(p.data.date),
      desc: p.data.title,
      href: `/blog/${p.id}/`,
    })),
    { n: "00", date: dimDateYearOnly(CAREER_START), desc: "Emisión inicial: inicio de carrera" },
  ];

  return {
    rev,
    revisions,
    revOf: (p: CollectionEntry<"blog">) => revById.get(p.id) ?? "00",
  };
}
