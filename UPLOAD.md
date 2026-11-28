# Replace the old GitHub upload (you run these)

Old remote had `.cursor/`, ops markdown piles, and possibly env backups. History must be **replaced**, not patched.

## 0) Security first

1. On GitHub: **revoke** any PAT that was ever embedded in a git remote URL.
2. Create a fresh token (or use SSH keys) with `repo` scope only as needed.

## 1) Confirm target repo

https://github.com/omega-c-sun/AI-Learning-Website-for-International-High-School-Students

(If this redirects to `omega-c-sun/-AI-`, it is the same repo — one force-push covers it.)

## 2) Init & force-push this clean tree

```bash
cd /root/AI/academic-export

git init
git checkout -b main
git add .
git status   # should NOT show .cursor, .env, node_modules, pdfs
git commit -m "Initial clean academic snapshot"

# use YOUR login (no password in URL)
git remote add origin https://github.com/omega-c-sun/AI-Learning-Website-for-International-High-School-Students.git
# or: git remote add origin git@github.com:omega-c-sun/AI-Learning-Website-for-International-High-School-Students.git

# DANGEROUS: overwrites remote main history
git push -u origin main --force
```

If branch protection blocks force-push: GitHub → Settings → Branches → allow force push temporarily, or delete & recreate the empty repo, then `git push -u origin main`.

## 3) Do not push from `/root/AI/Ivy`

That working tree is the live product and still dirty with secrets/config. Only push **`academic-export`**.
