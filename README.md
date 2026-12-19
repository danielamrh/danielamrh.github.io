# danielamrh.github.io

Persönliche Portfolio-Seite (Astro, statisch, GitHub Pages).

## Lokal starten

```powershell
npm install
npm run dev      # http://localhost:4321
npm run build    # Ausgabe in dist/
```

## Inhalte pflegen

| Was | Wo |
|---|---|
| Name, Tagline, Links, CV-Einträge, Skills | `src/data/profile.ts` |
| Projekte (eine Datei pro Projekt) | `src/content/projects/*.md` |
| CV als PDF | `public/cv.pdf` |
| Bilder / GIFs | `public/images/…`, im Projekt mit `image: /images/…` |
| Repos, die nie in „More on GitHub“ erscheinen sollen | `EXCLUDE` in `src/components/MoreRepos.astro` |

Alle offenen Stellen sind mit `TODO` markiert. Ein Projekt verstecken: `draft: true`.
YAML-Hinweis: Zeilen mit `: ` im Text in Anführungszeichen setzen.

## Veröffentlichen

1. Auf GitHub ein **öffentliches** Repo mit dem Namen `danielamrh.github.io` anlegen.
2. Repo → Settings → Pages → Source: **GitHub Actions**.
3. Auf `main` pushen; der Workflow `.github/workflows/deploy.yml` baut und deployt.
4. Seite: https://danielamrh.github.io
