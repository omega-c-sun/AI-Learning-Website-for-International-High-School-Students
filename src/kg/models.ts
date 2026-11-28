// KG schema sketch. a=subjectId, b=moduleId, s=label, x=category, y=mastery
export type Cat = 'P1' | 'P2' | 'P3' | 'P4' | 'P5';

export interface KgNode {
  a: string;
  b: string;
  s: string;
  x: Cat;
  y?: number;
  d?: number;
}

export interface Atom {
  a: string;
  b: string;
  s: string;
  o: number;
  lv: 'foundational' | 'procedural' | 'application' | 'integrative';
  d?: number;
  tags?: string[];
}

export interface Edge {
  src: string;
  dst: string;
  t: 'prerequisite' | 'related' | 'enable';
}
