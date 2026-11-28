// Infer prereq/related among modules. AI edits edges only, never node text.
// a=subjectId, ns=nodes, r=one result, cnt=updated count, tmp=errors

export interface InNode {
  id: string;
  s: string;
  tags: string[];
  o: number;
}

export interface Rel {
  id: string;
  pre: string[];
  rel: string[];
  d: number;
}

export type SaveFn = (a: string, r: Rel) => Promise<boolean>;
export type AiFn = (ns: InNode[]) => Promise<Rel[]>;

/** Run relation inference for one subject. */
export async function runInfer(
  a: string,
  ns: InNode[],
  ai: AiFn,
  save: SaveFn
): Promise<{ ok: boolean; cnt: number; tmp: string[] }> {
  const tmp: string[] = [];
  if (!ns.length) return { ok: false, cnt: 0, tmp: [`empty:${a}`] };

  let cnt = 0;
  const rs = await ai(ns);
  for (const r of rs) {
    try {
      const ok = await save(a, r);
      if (ok) cnt++;
      else tmp.push(`miss:${r.id}`);
    } catch (e: any) {
      tmp.push(`err:${r.id}:${e?.message || e}`);
    }
  }
  return { ok: tmp.length === 0, cnt, tmp };
}

/** Build prompt payload (ids + names only). */
export function pack(ns: InNode[]): string {
  return JSON.stringify(
    ns.map((n) => ({ id: n.id, name: n.s, tags: n.tags, order: n.o }))
  );
}
