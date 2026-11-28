# Production tree (sketch only)

```text
frontend/          React + Vite UI
  src/pages/       learning, admin KG, practice, auth
  src/components/  knowledgeGraph/*, chat, analytics
  src/store/       zustand stores
server/            Express + TS API
  src/routes/      /api/learning/*, /api/admin/*, auth
  src/services/    kg, rag, ability, practice, llm providers
  src/models/      mongoose schemas
data-service/      optional seed/sync helper
```

This academic export keeps only distilled `src/*` modules above, not the full app or `node_modules`.
