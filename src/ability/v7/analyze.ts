// Ability analysis v7: growth language + local score heuristic then LLM narrative.
// f=feature for one ability, b=base score, t=trend, cnt=attempts, a=acc

export const MAP: Record<string, string> = {
  理解能力: 'understanding_interpretation',
  逻辑推理能力: 'logical_analytical_thinking',
  结构能力: 'structural_recognition',
  精准度能力: 'precision_detail_management',
  '符号/数据能力': 'symbolic_data_handling',
  空间能力: 'spatial_multidimensional_tracking',
  步骤思维能力: 'procedural_sequential_thinking',
};

export interface V7Out {
  overall_summary: string;
  abilities: Record<string, { score: number; narrative: string }>;
}

/** Score one ability feature bag into [80,100]. */
export function score(f: any): number {
  const a = f?.accuracy ?? 0.5;
  const cnt = f?.attempts ?? 0;
  const t = f?.recent_trend ?? 0;
  let b = 85;
  if (a < 0.6) b -= 3;
  else if (a < 0.7) b -= 1;
  else if (a >= 0.9) b += 4;
  else if (a >= 0.8) b += 2;
  b += Math.min(cnt / 20, 5);
  if (t > 0.1) b += 2;
  else if (t < -0.1) b -= 2;
  const tmp = Math.random() * 4 - 2;
  return Math.max(80, Math.min(100, Math.round(b + tmp)));
}

export type ChatFn = (p: string) => Promise<string>;

/** Ask LLM for growth-style 7-dim narrative; attach local scores. */
export async function runV7(features: any, chat: ChatFn): Promise<V7Out> {
  const p = `成长型7维报告。数据:${JSON.stringify(features)}。禁止负面词，分段写每维。`;
  const txt = await chat(p);
  const out: V7Out = { overall_summary: '', abilities: {} };
  // x=line buffer parse (simplified)
  const lines = txt.split(/\n+/);
  let cur: string | null = null;
  let buf = '';
  for (const x of lines) {
    const hit = Object.keys(MAP).find((k) => x.includes(k));
    if (hit) {
      if (cur) out.abilities[MAP[cur]] = { score: score(features?.[MAP[cur]] || {}), narrative: buf.trim() };
      cur = hit;
      buf = x + ' ';
    } else if (x.includes('总结')) {
      out.overall_summary += x + ' ';
    } else if (cur) buf += x + ' ';
  }
  if (cur) out.abilities[MAP[cur]] = { score: score(features?.[MAP[cur]] || {}), narrative: buf.trim() };
  return out;
}
