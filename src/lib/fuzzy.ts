const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/**
 * Subsequence match: every character of `query` must appear in `text`, in order.
 * Returns a score (higher is better) and the matched indices, or null.
 * Consecutive characters and characters at the start of a word score more.
 */
export function fuzzyMatch(query: string, text: string): { score: number; indices: number[] } | null {
  const q = fold(query.replace(/\s+/g, ""));
  if (!q) return { score: 0, indices: [] };
  const t = fold(text);
  const indices: number[] = [];
  let score = 0;
  let prev = -2;
  let qi = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] !== q[qi]) continue;
    let s = 1;
    if (ti === prev + 1) s += 4;
    if (ti === 0 || /[\s\-_/.]/.test(t[ti - 1])) s += 3;
    score += s;
    indices.push(ti);
    prev = ti;
    qi++;
  }
  if (qi < q.length) return null;
  // Prefer tighter matches.
  return { score: score - (indices[indices.length - 1] - indices[0]) * 0.1, indices };
}
