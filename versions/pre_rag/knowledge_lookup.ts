// Pre-RAG knowledge search: regex / keyword over Mongo-like docs (no vectors).
// q=query, docs=store, s=haystack, hit=match list

export interface Doc {
  id: string;
  t: string;
  cat?: string;
}

/** Naive substring filter (stand-in for old regex KnowledgeBase find). */
export function lookup(q: string, docs: Doc[], lim = 5): Doc[] {
  const x = q.trim().toLowerCase();
  if (!x) return [];
  const hit: Doc[] = [];
  for (const d of docs) {
    const s = d.t.toLowerCase();
    if (s.includes(x)) hit.push(d);
    if (hit.length >= lim) break;
  }
  return hit;
}
