// RAG: retrieve knowledge (+ optional user ctx) then enrich prompt.
// q=query, o=opts, k=knowledge hits, u=user ctx, s=sources, p=prompt

export interface Hit {
  text: string;
  score: number;
}

export interface Ctx {
  knowledge: string[];
  userContext?: string[];
  sources: Array<{ type: string; content: string; score: number }>;
}

export interface Opt {
  lim?: number;
  uid?: string;
  sid?: string;
  withUser?: boolean;
}

export type RetrieveFn = (q: string, o: Opt) => Promise<Hit[]>;
export type BasePromptFn = (mode: string) => Promise<string>;

/** Merge retrieval into system prompt. */
export async function enrich(
  q: string,
  mode: string,
  o: Opt,
  getBase: BasePromptFn,
  getKnow: RetrieveFn,
  getUser?: RetrieveFn
): Promise<string> {
  const lim = o.lim ?? 5;
  let p = await getBase(mode || 'general');
  const k = await getKnow(q, { ...o, lim });
  if (k.length) {
    p += '\n\nKnowledge:\n' + k.map((x, i) => `${i + 1}. ${x.text}`).join('\n');
  }
  if (o.withUser && o.uid && getUser) {
    const u = await getUser(q, { uid: o.uid, lim: 3 });
    if (u.length) p += '\n\nUser Context:\n' + u.map((x, i) => `${i + 1}. ${x.text}`).join('\n');
  }
  return p.replace(/\{\{userMessage\}\}/g, q);
}

/** Package retrieval context for debug. */
export async function pack(
  q: string,
  o: Opt,
  getKnow: RetrieveFn,
  getUser?: RetrieveFn
): Promise<Ctx> {
  const k = await getKnow(q, o);
  const s = k.map((x) => ({ type: 'knowledge', content: x.text, score: x.score }));
  const out: Ctx = { knowledge: k.map((x) => x.text), sources: s };
  if (o.withUser && o.uid && getUser) {
    const u = await getUser(q, { uid: o.uid, lim: 3 });
    out.userContext = u.map((x) => x.text);
    out.sources.push(...u.map((x) => ({ type: 'user_context', content: x.text, score: x.score })));
  }
  return out;
}
