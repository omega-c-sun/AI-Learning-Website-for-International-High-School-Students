# Architecture (short)

```text
Browser (React)
    |  HTTPS /api
Nginx
    |-> Vite frontend (UI: learning, KG views, practice)
    |-> Express API (TS)
           |-> MongoDB  (users, questions, KG nodes/edges, practice)
           |-> Redis    (session/cache)
           |-> LLM API  (chat / vision / reasoner)
```

Main learning loops:

1. **KG** — modules/atoms stored in DB; AI may only infer edges (prereq/related), not invent node text.
2. **Practice / Benchmark** — fixed question banks → session → score → features.
3. **Ability** — feature blob → LLM JSON report (v6 detailed / v7 growth).
4. **RAG** — query → embed/search knowledge (+ optional user ctx) → enrich system prompt → answer.
