# 📖 WordPress-Einbindung – "Kein Bier mit Nazis"

**Ziel:** Das Spiel in eine WordPress-Seite einbinden, sodass es direkt spielbar ist.

---

## ⚡ Kurzfassung

| Weg | Datei | Wann? |
|-----|-------|-------|
| **A – iFrame** (empfohlen) | `index.wordpress.html` hochladen | Du kannst Dateien per FTP/Medienverwaltung hochladen |
| **B – Custom-HTML-Block** | `embed.wordpress.html` einfügen | Du kannst nur HTML in den Editor einfügen |

Beide Dateien werden aus `index.html` erzeugt – siehe [Dateien neu erzeugen](#-dateien-neu-erzeugen).

---

## 🅰️ Methode A: iFrame (empfohlen)

Der iFrame kapselt das Spiel komplett ab: kein CSS-Konflikt mit dem Theme, keine
Plugin-Filter, kein Ärger mit `wpautop`.

### Schritt 1 – Datei hochladen

`index.wordpress.html` auf den Server laden, z. B. nach
`/wp-content/uploads/thekenspiel/index.html`.

> Die WordPress-Medienverwaltung akzeptiert `.html` standardmäßig **nicht**.
> Nutze FTP/SFTP oder den Dateimanager deines Hosters.

### Schritt 2 – iFrame einfügen

Neue Seite → Block **"Individuelles HTML"** → einfügen:

```html
<div style="max-width: 480px; margin: 0 auto;">
  <iframe
      src="/wp-content/uploads/thekenspiel/index.html"
      title="Kein Bier mit Nazis"
      style="display: block; width: 100%; aspect-ratio: 9 / 16; max-height: 85vh; border: 0; border-radius: 16px;"
      allow="autoplay; fullscreen"
      allowfullscreen
      loading="lazy">
  </iframe>
</div>
```

Fertig. Der Vollbild-Button im Spiel funktioniert dank `allowfullscreen`.

---

## 🅱️ Methode B: Custom-HTML-Block

Nutze diesen Weg, wenn du keine Dateien hochladen kannst.

1. Inhalt von **`embed.wordpress.html`** vollständig kopieren.
2. Neue Seite → Block **"Individuelles HTML"** → einfügen.
3. Veröffentlichen.

Das Snippet ist dafür gebaut:

- **kein** `<!DOCTYPE>`, `<html>`, `<head>` oder `<body>` – WordPress würde diese entfernen
- **alle** CSS-Regeln sind auf `#kbmn` begrenzt, das Theme bleibt unangetastet
- das Spiel füllt einen **Container** (max. 480 px breit, 9:16), nicht den Bildschirm
- **keine** externe JavaScript-Datei – ein relativer Pfad würde in WordPress ins Leere zeigen

### Voraussetzungen

- Dein Benutzer braucht die Berechtigung `unfiltered_html` (Administrator in einer
  Einzelinstallation hat sie). Ohne sie entfernt WordPress `<script>` und `<style>`.
- Bei Multisite haben nur Super-Admins diese Berechtigung → dann **Methode A** nutzen.

---

## 🎬 Medien konfigurieren

Alle Pfade hängen an zwei Attributen am Container:

```html
<div id="kbmn"
     data-media-base="https://jeff-dich.de/wp-content/uploads/"
     data-font-url="https://jeff-dich.de/wp-content/uploads/et-fonts/Alata-Regular.ttf"
     data-avatars="drinks">
```

Liegen die Dateien woanders, reicht es, die beiden Pfad-Werte zu ändern – sonst nichts.

`data-avatars` steuert die Motive der Gäste: `drinks` (Standard) oder `animals`.
Sie sind bewusst zufällig und **ohne Bezug zum Spruchtyp** – sonst könnte man
raten, ohne den Spruch zu lesen.

### Erwartete Dateien unter `data-media-base`

| Zweck | Dateiname (erste Wahl) | Alternative |
|-------|------------------------|-------------|
| Hintergrundvideo | `Kneipe-2.mp4` | – |
| Hintergrundmusik | `keinbiermitnazistrack_leiser.mp3` | `keinbiermitnazistrack.mp3` |
| Ablehnen | `jeff-dich.mp3` | – |
| Diskutieren | `click1.mp3` | `blabla.mp3` |
| Anstoßen | `glasklingen.mp3` | `prost.mp3` |
| Fehler | `fehler.mp3` | – |
| Sieg | `victory.mp3` | `gewonnen.mp3` |
| Niederlage | `gameover.mp3` | – |

Pro Ton sind mehrere Namen hinterlegt – der erste abspielbare gewinnt. So läuft
dieselbe Datei mit dem Bestand aus `media/` **und** mit dem auf jeff-dich.de.

**Fehlende Medien brechen das Spiel nicht.** Ohne Video bleibt der dunkelgrüne
Hintergrund, ohne Tondateien wird stumm gespielt, ohne Schriftart greift die
Systemschrift. Getestet mit vollständig blockierten Medien-URLs.

---

## 🔧 Dateien neu erzeugen

`index.wordpress.html` und `embed.wordpress.html` werden **generiert** – bitte nicht
direkt bearbeiten. Änderungen gehören in `index.html`:

```bash
node tools/build-wordpress.mjs
```

Andere Medienbasis:

```bash
KBMN_MEDIA_BASE="https://example.org/spiel/media/" \
KBMN_FONT_URL="https://example.org/spiel/media/Alata-Regular.ttf" \
node tools/build-wordpress.mjs
```

---

## 🩺 Fehlerbehebung

| Problem | Ursache | Lösung |
|---------|---------|--------|
| **Seite bleibt leer / nur grüner Hintergrund** | `<style>` nicht geschlossen – der Browser verschluckt dann das gesamte `<body>` | War der ursprüngliche Fehler, ist behoben. Bei eigenen Änderungen darauf achten. |
| **Nur Text, kein Spiel** | WordPress hat `<script>`/`<style>` entfernt (fehlendes `unfiltered_html`) | Methode A (iFrame) nutzen |
| **Theme-Layout kaputt** | Fremdes CSS mit globalen `html, body`-Regeln | `embed.wordpress.html` verwenden – dessen CSS ist auf `#kbmn` begrenzt |
| **Spiel füllt den ganzen Bildschirm** | Standalone-Datei statt Embed eingefügt | `embed.wordpress.html` nutzen oder Methode A |
| **Kein Video** | Datei fehlt, falscher Pfad, oder Browser ohne H.264 | `data-media-base` prüfen; Spiel läuft auch ohne Video |
| **Kein Ton** | Browser blockiert Autoplay | Ton startet erst nach dem ersten Klick – das ist so gewollt |
| **Schrift sieht anders aus** | `.ttf` ohne CORS-Header von fremder Domain | Schrift auf dieselbe Domain legen oder `Access-Control-Allow-Origin` setzen; sonst Systemschrift |
| **Buttons reagieren nicht** | JavaScript-Fehler | Browser-Konsole (F12) öffnen und Meldung prüfen |
| **Doppelte IDs auf der Seite** | Spiel zweimal eingebunden | Pro Seite nur **eine** Einbindung |

---

## ♿ Barrierefreiheit & Bedienung

| Aktion | Tastatur | Touch/Maus |
|--------|----------|------------|
| Ablehnen | `1` | 🛑 JEFF DICH |
| Diskutieren | `2` | 💬 REDEN |
| Anstoßen | `3` | 🍻 PROST |
| Pause | `Leertaste` / `Esc` | – |
| Ton, Dunkelmodus, Vollbild | – | Buttons oben rechts |

Die Tastatursteuerung ignoriert Eingabefelder – Formulare auf derselben
WordPress-Seite werden nicht gestört.

---

## 🔗 Links

- Projektseite: <https://jeff-dich.de/games/kein-bier-mit-nazis/>
- Hintergrund: <https://jeff-dich.de/games/kein-bier-mit-nazis/wir-muessen-reden/>
- Issues: <https://github.com/daimpad/thekenspiel/issues>
