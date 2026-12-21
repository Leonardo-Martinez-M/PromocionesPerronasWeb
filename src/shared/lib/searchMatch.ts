/**
 * Normaliza texto para búsquedas tolerantes: quita acentos/diacríticos,
 * pasa a minúsculas y reemplaza signos/guiones por espacios simples.
 */
export function normalizeSearchText(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Distancia de Levenshtein acotada: devuelve `maxDist + 1` tan pronto
 * se supera el límite para mantener el filtrado instantáneo.
 */
function levenshtein(a: string, b: string, maxDist: number): number {
  if (a === b) return 0;
  const lenA = a.length;
  const lenB = b.length;
  if (Math.abs(lenA - lenB) > maxDist) return maxDist + 1;

  let prev = new Array<number>(lenB + 1);
  let curr = new Array<number>(lenB + 1);
  for (let j = 0; j <= lenB; j += 1) prev[j] = j;

  for (let i = 1; i <= lenA; i += 1) {
    curr[0] = i;
    let rowMin = curr[0];
    const charA = a.charCodeAt(i - 1);

    for (let j = 1; j <= lenB; j += 1) {
      const cost = charA === b.charCodeAt(j - 1) ? 0 : 1;
      const value = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + cost,
      );
      curr[j] = value;
      if (value < rowMin) rowMin = value;
    }

    if (rowMin > maxDist) return maxDist + 1;
    const temp = prev;
    prev = curr;
    curr = temp;
  }

  return prev[lenB];
}

/**
 * Comprueba si todos los términos de búsqueda coinciden contra los campos dados,
 * ignorando acentos, guiones y tolerando pequeños errores tipográficos.
 */
export function matchesSearchQuery(query: string, fields: string[]): boolean {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return true;

  const tokens = normalizedQuery.split(" ").filter(Boolean);
  if (tokens.length === 0) return true;

  const normalizedFields = fields.map(normalizeSearchText).filter(Boolean);
  const haystack = normalizedFields.join(" ");
  const compactHaystack = haystack.replace(/\s+/g, "");
  const words = Array.from(new Set(haystack.split(" ").filter(Boolean)));

  return tokens.every((token) => {
    if (haystack.includes(token)) return true;

    const compactToken = token.replace(/\s+/g, "");
    if (compactToken && compactHaystack.includes(compactToken)) return true;

    if (token.length >= 4) {
      const maxDist = token.length >= 7 ? 2 : 1;
      for (const word of words) {
        if (levenshtein(token, word, maxDist) <= maxDist) return true;
        if (word.length > token.length && levenshtein(token, word.slice(0, token.length), 1) <= 1) {
          return true;
        }
      }
    }

    return false;
  });
}
