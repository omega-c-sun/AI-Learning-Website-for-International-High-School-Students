// Benchmark: start session from fixed bank, or resume in-progress; complete with answers.
// u=userId, a=subjectId, b=bank, t=test session, qs=question entries, cnt=total

export interface QEnt {
  qid: string;
  o: number;
  atoms?: string[];
}

export interface Bank {
  a: string;
  qs: QEnt[];
  on: boolean;
}

export interface Test {
  id: string;
  u: string;
  a: string;
  qs: QEnt[];
  st: 'in_progress' | 'done';
  cnt: number;
}

export interface Ans {
  qid: string;
  ok: boolean;
}

export type FindBank = (a: string) => Promise<Bank | null>;
export type FindOpen = (u: string, a: string) => Promise<Test | null>;
export type SaveTest = (t: Omit<Test, 'id'> & { id?: string }) => Promise<Test>;

/** Start or resume benchmark. */
export async function start(
  u: string,
  a: string,
  findBank: FindBank,
  findOpen: FindOpen,
  save: SaveTest
): Promise<Test> {
  const cur = await findOpen(u, a);
  if (cur) return cur;
  const b = await findBank(a);
  if (!b || !b.on || !b.qs.length) throw new Error('no bank');
  return save({
    u,
    a,
    qs: b.qs,
    st: 'in_progress',
    cnt: b.qs.length,
  });
}

/** Finish test: accuracy = correct/cnt. */
export function finish(t: Test, ans: Ans[]): { t: Test; acc: number; ok: number } {
  let ok = 0;
  for (const x of ans) if (x.ok) ok++;
  const acc = t.cnt ? ok / t.cnt : 0;
  return { t: { ...t, st: 'done' }, acc, ok };
}
