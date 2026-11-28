# AI Learning Platform (academic snapshot)

International high-school learning site: knowledge graph, ability diagnosis, RAG Q&A, and benchmark practice.

This tree is a **cleaned, redacted snapshot** of core modules (not the full production monorepo). No secrets, editor configs, or papers.

## Layout

| Path | Role |
|------|------|
| `src/kg/` | Knowledge graph: nodes/atoms, relation inference, graph UI sketch |
| `src/ability/v6/` | Ability analysis v6 (structured 7-dim diagnosis) |
| `src/ability/v7/` | Ability analysis v7 (growth-language + score heuristic) |
| `src/rag/` | RAG retrieve + prompt enrich |
| `src/bench/` | Benchmark test start/complete flow |
| `versions/` | Intermediate product slices + short notes |
| `data/survey/` | Placeholder for survey data (original local copy lost) |
| `web_sketch/` | High-level frontend/backend tree only |
| `architecture.md` | One-page architecture |
| `UPLOAD.md` | How to replace the old GitHub upload |

Variable names in `src/` are intentionally short (`a`, `x`, `cnt`…); each file header maps them.
