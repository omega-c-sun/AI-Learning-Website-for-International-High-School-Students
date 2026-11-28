// Build cytoscape-like elements for atom neighborhood.
// c=center id, p=prereqs, e=enables, r=related, n=nodes, g=edges

export interface N {
  id: string;
  s: string;
}

export function buildGraph(c: string, p: N[], e: N[], r: N[]) {
  const n: any[] = [{ data: { id: c, label: 'Current', type: 'center' } }];
  const g: any[] = [];

  for (const x of p) {
    n.push({ data: { id: x.id, label: x.s, type: 'prerequisite' } });
    g.push({ data: { id: `e-${x.id}-${c}`, source: x.id, target: c, type: 'prerequisite' } });
  }
  for (const x of e) {
    n.push({ data: { id: x.id, label: x.s, type: 'enable' } });
    g.push({ data: { id: `e-${c}-${x.id}`, source: c, target: x.id, type: 'enable' } });
  }
  for (const x of r) {
    n.push({ data: { id: x.id, label: x.s, type: 'related' } });
    g.push({ data: { id: `e-${c}-${x.id}-r`, source: c, target: x.id, type: 'related' } });
  }
  return { n, g };
}
