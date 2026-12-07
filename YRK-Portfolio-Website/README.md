# You-Rim Kim – Portfolio

Statische Website (HTML, CSS, JS) – läuft direkt auf GitHub Pages, ohne Build-Schritt.

## Struktur

```
index.html          Startseite (Cover, That's me, Strategist, Creator, Brands, Contact)
impressum.html      Impressum
datenschutz.html    Datenschutzerklärung
assets/css/style.css
assets/js/main.js
assets/fonts/       selbst gehostete Schriften (DSGVO: keine Verbindung zu Google Fonts)
assets/img/         deine Fotos
assets/video/       deine UGC-Videos
.nojekyll           sorgt dafür, dass GitHub die Dateien 1:1 ausliefert
```

## 1. Fotos & Videos einfügen

Lege die Dateien mit genau diesen Namen ab – solange eine Datei fehlt, zeigt die Seite einen gestalteten Platzhalter.

| Datei | Wo | Format |
|---|---|---|
| `assets/img/portrait-cover.jpg` | Kreis im Cover | quadratisch, ca. 1200 × 1200 px, Gesicht mittig |
| `assets/img/portrait-about.jpg` | Bogen bei „That's me" | hochkant 3:4, ca. 900 × 1200 px |
| `assets/video/ugc-urban-sports-club.mp4` | Creator-Section | 9:16, MP4 (H.264), möglichst < 8 MB, ohne Ton ok |
| `assets/video/ugc-hinge.mp4` | Creator-Section | 9:16 |
| `assets/video/ugc-on.mp4` | Creator-Section | 9:16 |
| `assets/video/ugc-project-4.mp4` bis `ugc-project-7.mp4` | Creator-Section, weitere Projekte (Titel und Beschreibung in `index.html` bei „Project 4–7“ anpassen) | 9:16 |
| `assets/video/about-video.mp4` (+ Vorschaubild `assets/img/about-video.jpg`) | Hochformat-Video neben der Liste bei „That's me“, läuft automatisch ohne Ton | 9:16 |
| `assets/img/ugc-urban-sports-club.jpg` / `ugc-hinge.jpg` / `ugc-on.jpg` / `ugc-project-4.jpg` … | Vorschaubild der Videos | 9:16 |
| `assets/img/og-image.jpg` | Vorschau beim Teilen (LinkedIn, WhatsApp) | 1200 × 630 px |

Bilder vorher komprimieren (z. B. squoosh.app), Videos z. B. mit HandBrake.
GitHub erlaubt max. 100 MB pro Datei – kleine Dateien laden aber deutlich schneller.

## 2. Logos statt Schriftzüge (optional)

Im Logo-Slider stehen die Markennamen aktuell als gesetzte Schriftzüge. Für echte Logos SVG/PNG in `assets/img/logos/` legen und in `index.html` z. B.
`<li><span class="wm-b">Gitti</span></li>` ersetzen durch
`<li><img src="assets/img/logos/gitti.svg" alt="Gitti"></li>`.
Wichtig: Jede Zeile existiert zweimal (zweite Liste mit `aria-hidden`), damit die Endlos-Animation funktioniert – beide ändern.

## 3. Vor dem Livegang prüfen

- [ ] Impressum: Adresse, Telefonnummer, ggf. USt-IdNr. eintragen (rosa markierte Stellen in `impressum.html` und `datenschutz.html`)
- [ ] Social-Links in `index.html` prüfen: Instagram `instagram.com/yourimkim`, TikTok `tiktok.com/@yourimkim`, LinkedIn `linkedin.com/in/yourimkim`
- [ ] Erlaubnis der Marken, die Videos als Referenz zu zeigen
- [ ] Hinweis: Impressum und Datenschutzerklärung sind eine solide Vorlage, aber keine Rechtsberatung. Wenn du später Tracking, ein Kontaktformular oder eingebettete Instagram-/YouTube-Videos einbaust, muss die Datenschutzerklärung erweitert werden.

## 4. Auf GitHub Pages veröffentlichen

1. Auf github.com einloggen → **New repository**.
   - Name `DEINUSERNAME.github.io` → Seite läuft unter `https://DEINUSERNAME.github.io`
   - oder beliebiger Name, z. B. `portfolio` → `https://DEINUSERNAME.github.io/portfolio`
   - Sichtbarkeit: **Public** (für GitHub Pages im kostenlosen Plan nötig)
2. Im neuen Repo **Add file → Upload files**, den *Inhalt* dieses Ordners hineinziehen (nicht den Ordner selbst; `index.html` muss ganz oben liegen). **Commit changes**.
   - Tipp: Die Datei `.nojekyll` ist auf dem Mac versteckt (`Cmd + Shift + .` zeigt sie an). Falls sie fehlt: im Repo **Add file → Create new file**, Name `.nojekyll`, leer speichern.
3. **Settings → Pages** → Source: *Deploy from a branch*, Branch: `main`, Ordner `/ (root)` → **Save**.
4. Nach 1–2 Minuten ist die Seite unter der angezeigten Adresse live.

### Eigene Domain (optional)
Settings → Pages → *Custom domain* eintragen (z. B. `yourimkim.com`), beim Domain-Anbieter die DNS-Einträge laut GitHub-Anleitung setzen und **Enforce HTTPS** aktivieren.

## Lizenzen
Schriften: Cardo, DM Sans – beide SIL Open Font License (siehe `assets/fonts/OFL-*.txt`).
