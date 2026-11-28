// Embedding + vector search stubs (keys via env placeholders only).
// t=text, v=vector, q=query vec, s=score, idx=store

export type EmbedFn = (t: string) => Promise<number[]>;

export interface Doc {
  id: string;
  t: string;
  v: number[];
}

/** Cosine similarity. */
export function sim(a: number[], b: number[]): number {
  let x = 0,
    y = 0,
    z = 0;
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) {
    x += a[i] * b[i];
    y += a[i] * a[i];
    z += b[i] * b[i];
  }
  const d = Math.sqrt(y) * Math.sqrt(z);
  return d ? x / d : 0;
}

/** Top-k search over in-memory docs. */
export function topk(q: number[], idx: Doc[], k = 5): Array<{ id: string; t: string; s: number }> {
  return idx
    .map((d) => ({ id: d.id, t: d.t, s: sim(q, d.v) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, k);
}

// API_KEY=REPLACE_ME  BASE_URL=https://api.example.com
