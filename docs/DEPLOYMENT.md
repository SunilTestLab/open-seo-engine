# Demo deployment

The demo is static HTML, CSS and JavaScript. No API, server, credentials, analytics, CDN or paid service is required. It runs a browser-only subset of checks, not the Python engine. It never appends pasted HTML to the document or uploads it.

## Local preview

From the repository root:

```bash
python -m http.server 8000 --directory docs --bind 127.0.0.1
```

Open http://127.0.0.1:8000. Try both presets, edit HTML, rerun checks and download JSON. Verify that the browser makes no external requests while auditing. Do not expose the Python crawler as a public service.

## Publish using GitHub Pages

A maintainer must open repository Settings > Pages, choose Deploy from a branch, select main and /docs, then Save. Check the Pages deployment and confirm the actual URL before sharing. Expected address for this repository: https://suniltestlab.github.io/open-seo-engine/ (not a verified live address until deployment succeeds).

## Community outreach

Share the repository and good-first-issue list only in communities that permit project announcements. Invite people to choose tasks voluntarily; do not promise PR acceptance, payment, employment or certificates. Encourage testing, original contributions and constructive review. Do not count stars, forks or automated work as external merged contributors.
