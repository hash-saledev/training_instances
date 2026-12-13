# AGENTS.md

## What this is
Despite the `training_python` name, there is **no Python code or runtime** here. It is a single-page vanilla JS trainer (PyTrainer) served by nginx in Docker.

## Run / stop
- `docker compose up -d` — site at http://localhost:8080
- `docker compose down` — stop
- `docker compose logs -f nginx` — inspect logs

## How it's wired
- The app is `frontend/index.html`, **self-contained**: inline `<style>` and `<script>`, inline SVG/data-URI favicon. No build step; edit and refresh the browser.
- `frontend/` is bind-mounted **read-only** into the container at `/usr/share/nginx/html`. `frontend/style.css` and `frontend/app.js` are legacy leftovers from the old landing page and are **not referenced** — don't edit them.
- `nginx.conf` is a single `server {}` block mounted to `/etc/nginx/conf.d/default.conf` (not the full nginx config). After editing it, run `docker compose restart nginx`.
- `try_files $uri $uri/ /index.html` acts as SPA fallback: unknown paths return `index.html`.

## App structure (all inside `frontend/index.html`)
- SPA views `home`, `theory`, `practice`, `progress` are toggled by hash routing (`#home`, etc.) via `history.pushState`/`popstate`.
- Questions live in the `QUESTIONS` array; practice tasks live in the `TASKS` array. Add content there, not in markup.
- Progress is persisted in `localStorage` under `pytrainer.progress.v1` (theory answers, solved tasks, code drafts). Update both UI counters and this key when changing state shape.
- Code checking is **heuristic regex/keyword matching**, not real Python execution. New tasks need `checks` entries with `label`, `hint`, and `test(code)`.
- "Скачать результат" builds a UTF-8 `.txt` report client-side via `Blob` + `URL.createObjectURL`.

## Editing conventions
- All user-facing text and comments are in **Russian** — keep them Russian.
- Hard constraint: no external libraries, frameworks, CDN links, external fonts, or remote images. Keep everything inline/data-URI.
- Reuse the CSS custom properties in `:root` instead of hardcoding colors. Keep layouts fluid: flex-wrap/grid + the `520px`/`720px` media queries; avoid fixed widths that break mobile.

## No tooling
There is no build, test, lint, formatter, or package manager. Do not invent or assume `npm`/`pytest` commands. Verify by refreshing http://localhost:8080.
