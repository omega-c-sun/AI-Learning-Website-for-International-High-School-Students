// Ability analysis v6: 7 dims, each needs problems/causes/interpretation/...
// f=features json, s=schema check, a=ability row, lbl=required labels

export const LBL = [
  '理解与解读能力',
  '逻辑与推理能力',
  '结构识别能力',
  '符号与数据处理能力',
  '过程与步骤思维',
  '空间与多维追踪能力',
  '精准度与细节控制能力',
];

export interface Row {
  ability_label: string;
  problems: string;
  causes: string;
  interpretation: string;
  friendly_explanation: string;
  suggested_actions: string;
}

export interface V6Out {
  overall_summary: string;
  abilities: Row[];
  improvement_plan: Array<{
    priority: string;
    focus_area: string;
    action: string;
    expected_outcome: string;
  }>;
}

export type LlmJson = (prompt: string) => Promise<V6Out>;

/** Validate all 7 labels + non-empty fields. */
export function ok(s: V6Out): boolean {
  const got = s.abilities.map((a) => a.ability_label);
  for (const x of LBL) if (!got.includes(x)) return false;
  for (const a of s.abilities) {
    if (!a.problems || !a.causes || !a.interpretation || !a.friendly_explanation || !a.suggested_actions)
      return false;
  }
  return true;
}

/** Build v6 prompt from feature blob. */
export function prompt(f: string): string {
  return `诊断7维能力。数据:\n${f}\n输出完整JSON: overall_summary, abilities[${LBL.length}], improvement_plan。`;
}

/** Generate v6 report via injected LLM. */
export async function runV6(f: any, llm: LlmJson): Promise<V6Out> {
  const p = prompt(JSON.stringify(f));
  const s = await llm(p);
  if (!ok(s)) throw new Error('v6 incomplete');
  return s;
}
