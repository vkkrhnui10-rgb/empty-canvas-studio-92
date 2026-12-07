/* Categories the client lists in the store questionnaire (name, sub-categories, picture) */
/** a category the client added: name, sub-categories, and the path of its picture */
export interface CatItem {
  n: string;
  s: string[];
  i?: string;
}
/** categories travel inside the normal answer (a list of text) as one small JSON per category */
export const isCats = (v: unknown): boolean =>
  Array.isArray(v) && v.length > 0 && v.every((x) => typeof x === "string" && x.startsWith('{"n"'));
export const parseCats = (v: unknown): CatItem[] =>
  (Array.isArray(v) ? v : []).flatMap((x) => {
    try {
      const o = JSON.parse(String(x));
      return [
        {
          n: String(o.n ?? ""),
          s: Array.isArray(o.s) ? o.s.map(String) : [],
          i: o.i ? String(o.i) : undefined,
        },
      ];
    } catch {
      return [];
    }
  });
export const catsValue = (l: CatItem[]): string[] =>
  l.map((c) => JSON.stringify({ n: c.n, s: c.s, ...(c.i ? { i: c.i } : {}) }));
