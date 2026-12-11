/**
 * Each Google Docs paragraph arrives ending in a single "\n", and in Markdown
 * a single line break does not start a new paragraph: a Doc without blank
 * lines between paragraphs came out as one block of text (9 notes until
 * December 2026). This puts a blank line between consecutive lines, except
 * between list items or table rows, which have to stay together.
 */
const ITEM_DE_LISTA = /^\s*([-*+]|\d+[.)])\s/;
const FILA_DE_TABLA = /^\s*\|/;

function vanJuntas(a: string, b: string): boolean {
  return (
    (ITEM_DE_LISTA.test(a) && ITEM_DE_LISTA.test(b)) ||
    (FILA_DE_TABLA.test(a) && FILA_DE_TABLA.test(b))
  );
}

export function separarParrafos(texto: string): string {
  const lineas = texto.split("\n");
  const salida: string[] = [];
  for (const linea of lineas) {
    const anterior = salida[salida.length - 1];
    if (
      anterior !== undefined &&
      anterior.trim() !== "" &&
      linea.trim() !== "" &&
      !vanJuntas(anterior, linea)
    ) {
      salida.push("");
    }
    salida.push(linea);
  }
  return salida.join("\n");
}
