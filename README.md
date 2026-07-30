# 🍺 Kein Bier mit Nazis

[![GitHub release](https://img.shields.io/github/v/release/daimpad/thekenspiel?style=for-the-badge)](https://github.com/daimpad/thekenspiel/releases)
[![GitHub last commit](https://img.shields.io/github/last-commit/daimpad/thekenspiel?style=for-the-badge)](https://github.com/daimpad/thekenspiel/commits/main)
[![GitHub issues](https://img.shields.io/github/issues/daimpad/thekenspiel?style=for-the-badge)](https://github.com/daimpad/thekenspiel/issues)
[![GitHub license](https://img.shields.io/github/license/daimpad/thekenspiel?style=for-the-badge)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/daimpad/thekenspiel?style=for-the-badge)](https://github.com/daimpad/thekenspiel/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/daimpad/thekenspiel?style=for-the-badge)](https://github.com/daimpad/thekenspiel/network)

---

## 🎮 **Spielbeschreibung**

**"Kein Bier mit Nazis"** ist ein **Reaktionsspiel** zur politischen Bildung, das in einer virtuellen Kneipe spielt. Die Spieler:innen müssen **Sprüche von Gästen** richtig einordnen und entsprechend reagieren:

- **🛑 JEFF DICH** → **Nazi-Sprüche ablehnen** (Roter Button)
- **💬 REDEN** → **Grauzonen diskutieren** (Gelber Button)
- **🍻 PROST** → **Positive Aussagen bestätigen** (Lila Button)

**Ziel**: Halte deine **Haltung (100%)** und sammle so viele **Punkte** wie möglich, bevor die Zeit abläuft oder deine Haltung auf 0% sinkt!

---

## 🌟 **Features**

### ✅ **Spielmechanik**
- **Neutrale Gast-Avatare** – zufällige Getränke ohne Bezug zum Spruchtyp.
  Wer den Spruch nicht liest, kann nicht raten. Nach der Entscheidung wird der
  Typ aufgelöst (💢 / 🤔 / 😊), damit man sieht, ob man richtig lag.
  Umschaltbar auf Tiere: `data-avatars="animals"` am `<div id="kbmn">`.
- **3 Schwierigkeitsstufen** (Leicht 🟢 / Mittel 🟡 / Schwer 🔴)
- **Dynamische Spawn-Raten** und Gast-Geschwindigkeiten
- **Echtzeit-Feedback** (Punkte, Haltung, Fehler)
- **Zeitlimit** (45–90 Sekunden je nach Schwierigkeit)

### 🎨 **Grafik & Animationen**
- **Partikeleffekte** (Sterne ⭐ / Herzen ❤️ / Funken ✨)
- **Bierkrug-Animationen** (Kippen, Wackeln, Glänzen)
- **Gast-Animationen** (Wackel-Effekt für natürliche Bewegung)
- **Tresen-Design** (Holztextur mit Maserung)
- **Hintergrund-Overlay** (Rauch/Nebel-Effekt)
- **Glow-Effekte** für Buttons
- **Intro-Animation** (Fade-in für alle Elemente)

### 🎚️ **Sound & Atmosphäre**
- **Hintergrundmusik** (Kneipen-Atmosphäre)
- **Sound-Effekte** für Aktionen (Ablehnen, Diskutieren, Anstoßen)
- **Fehler-Sound** bei falschen Aktionen
- **Sound-Toggle** (🔊/🔇) zum Stummschalten

### 🏆 **Highscore-System**
- **Top 5 Bestenliste** mit Namen, Punkten und Haltung
- **Schwierigkeitsstufen** werden gespeichert
- **Lokale Speicherung** (localStorage)

### ♿ **Barrierefreiheit**
- **Tastatursteuerung** (1, 2, 3 für Aktionen)
- **ARIA-Labels** für alle interaktiven Elemente
- **Fokus-Stile** für Buttons
- **Screenreader-Unterstützung**

### 🌃 **Dark Mode**
- **Toggle-Button** (🌙/☀️) für dunklen Modus
- **Angepasste Farben** für bessere Lesbarkeit
- **Einstellung wird gespeichert**

### 📱 **Mobile-Optimierung**
- **Touch-Steuerung** für Smartphones/Tablets
- **Safe-Area-Unterstützung** (iOS)
- **Vibration-Feedback** (falls unterstützt)
- **Responsive Design** für alle Bildschirmgrößen

---

## 📸 **Screenshots**

*(Screenshots werden noch ergänzt.)*

---

## 🎯 **Zielgruppe**

- **Politisch Interessierte** (Aufklärung über Rassismus & Demokratie)
- **Gamer** (Schnelle Reaktionsspiele)
- **Bildungseinrichtungen** (Schulen, Universitäten, Workshops)
- **Kneipen & Bars** (Als Unterhaltung oder Diskussionsgrundlage)

---

## 🚀 **Installation & Ausführung**

### **Option 1: Direkt im Browser spielen**
1. **Repository klonen**:
   ```bash
   git clone https://github.com/daimpad/thekenspiel.git
   cd thekenspiel
   ```
2. **`index.html` in einem Browser öffnen** (z. B. Chrome, Firefox, Edge).

### **Option 2: Lokale Entwicklung**
1. **Repository klonen** (siehe oben).
2. **Lokalen Server starten** (z. B. mit Python):
   ```bash
   python3 -m http.server 8000
   ```
3. **Im Browser öffnen**: [http://localhost:8000](http://localhost:8000)

### **Option 3: GitHub Pages**
- **Live-Demo**: [Hier klicken](https://daimpad.github.io/thekenspiel/)
- Wird bei jedem Push auf `main` automatisch deployed (siehe `.github/workflows/`).

### **Option 4: WordPress**
Siehe [WORDPRESS_GUIDE.md](WORDPRESS_GUIDE.md). Kurz:
```bash
node tools/build-wordpress.mjs
```
erzeugt `index.wordpress.html` (für die iFrame-Einbindung) und
`embed.wordpress.html` (für den Custom-HTML-Block).

> **Hinweis:** `index.html` direkt per Doppelklick zu öffnen (`file://`) funktioniert,
> aber die Schriftart wird von Browsern dann wegen CORS blockiert. Für den
> vollen Eindruck einen lokalen Server nutzen (Option 2).

---

## 🛠️ **Technologien & Abhängigkeiten**

| **Technologie** | **Verwendung** | **Version** |
|-----------------|----------------|-------------|
| **HTML5** | Struktur & Inhalt | – |
| **CSS3** | Styling & Animationen | – |
| **JavaScript (ES6+)** | Spiel-Logik & Interaktivität | – |
| **Canvas API** | Grafik-Rendering | – |
| **localStorage** | Highscore-Speicherung | – |
| **Page Visibility API** | Spiel pausieren bei Tab-Wechsel | – |
| **Vibration API** | Mobile Feedback | – |

**✅ Keine externen Abhängigkeiten, kein Build-Schritt fürs Spiel.**
Alles steckt in `index.html`. Medien liegen in `media/` und sind über die
Attribute `data-media-base` / `data-font-url` am `<div id="kbmn">` umkonfigurierbar.
Fehlen Medien, läuft das Spiel trotzdem (ohne Video/Ton, mit Systemschrift).

---

## 📦 **Projektstruktur**

```
thekenspiel/
├── index.html                  # Quelle: Spiel komplett (HTML + CSS + JS)
├── index.wordpress.html        # generiert: Standalone-Doku für iFrame-Einbindung
├── embed.wordpress.html        # generiert: Snippet für den Custom-HTML-Block
├── tools/
│   └── build-wordpress.mjs     # erzeugt die beiden WordPress-Dateien
├── media/                      # Video, Sounds, Schriftart
├── WORDPRESS_GUIDE.md          # WordPress-Einbindung
├── README.md                   # Projekt-Dokumentation (diese Datei)
└── LICENSE                     # Lizenz (MIT)
```

> **`index.html` ist die einzige Quelle.** Die beiden `*.wordpress.html` werden mit
> `node tools/build-wordpress.mjs` daraus erzeugt und sollten nicht direkt
> bearbeitet werden.

---

## 🎛️ **Steuerung**

| **Aktion** | **Tastatur** | **Touch** |
|------------|--------------|-----------|
| **Ablehnen (🛑)** | `1` | Linker Button |
| **Diskutieren (💬)** | `2` | Mittlerer Button |
| **Anstoßen (🍻)** | `3` | Rechter Button |
| **Pause** | `Leertaste` oder `Esc` | – |
| **Sound an/aus** | – | 🔊/🔇 Button (oben rechts) |
| **Dark Mode** | – | 🌙/☀️ Button (oben rechts) |
| **Vollbild** | – | ⛶ Button (oben rechts) |

---

## 📊 **Spielbalance & Schwierigkeitsstufen**

| **Stufe** | **Zeit** | **Spawn-Intervall** | **Gast-Geschwindigkeit** | **Nazi-Spawn-Rate** | **Punkte pro Aktion** | **Haltung-Verlust (Falsch)** |
|-----------|----------|---------------------|--------------------------|--------------------|--------------------------------|-----------------------------|
| **Leicht 🟢** | 90s | 3000–5000ms | 0.8–1.5 | 20% | +20 | -15% |
| **Mittel 🟡** | 60s | 2200–4000ms | 1.1–2.6 | 25% | +25 | -20% |
| **Schwer 🔴** | 45s | 1500–3000ms | 1.5–3.0 | 35% | +30 | -25% |

---

## 🏆 **Highscores & Erfolge**

- **Top 5** werden lokal gespeichert.
- **Schwierigkeitsstufe** wird angezeigt.
- **Neuer Highscore?** → Name eingeben und speichern!

---

## 🤝 **Mitwirken**

### **🐛 Bugs melden**
Falls du einen Fehler findest, **erstelle ein Issue** mit:
- **Beschreibung** des Problems
- **Schritte zur Reproduktion**
- **Browser/Gerät** (z. B. Chrome auf Android)
- **Screenshots** (falls möglich)

### **💡 Feature-Vorschläge**
Hast du Ideen für neue Features? **Erstelle ein Issue** mit:
- **Beschreibung** der Idee
- **Nutzen** für das Spiel
- **Mögliche Umsetzung** (falls du eine hast)

### **👩‍💻 Code beitragen**
1. **Fork** das Repository.
2. **Erstelle einen Branch** (`git checkout -b feature/neues-feature`).
3. **Commit** deine Änderungen (`git commit -m "Feature: XYZ hinzugefügt"`).
4. **Push** den Branch (`git push origin feature/neues-feature`).
5. **Erstelle einen Pull Request**.

---

## 📜 **Lizenz**

Dieses Projekt steht unter der **MIT-Lizenz** – siehe [LICENSE](LICENSE) für Details.

---

## 🙏 **Danksagungen**

- **Jeff Dich** für die Bereitstellung der Medien (Videos, Audio, Fonts)
- **Alle Mitwirkenden** für Feedback und Verbesserungen
- **Die Open-Source-Community** für Tools und Bibliotheken

---

## 📞 **Kontakt**

| **Plattform** | **Link** |
|---------------|----------|
| **GitHub** | [@daimpad](https://github.com/daimpad) |
| **Website** | [jeff-dich.de](https://jeff-dich.de/) |
| **E-Mail** | [Kontaktformular](https://jeff-dich.de/kontakt/) |

---

## 🎓 **Hintergrund & Ziel**

"Kein Bier mit Nazis" ist ein **politisches Aufklärungs-Spiel**, das spielerisch **Haltung gegen Rassismus und Menschenfeindlichkeit** fördert. Das Spiel soll:

✅ **Sensibilisieren** für problematische Aussagen
✅ **Reaktionsfähigkeit** trainieren
✅ **Diskussionen anregen** über politische Themen
✅ **Spaß machen** mit einem ernsten Thema

**Zielgruppe**: Jugendliche und Erwachsene, die sich mit **Demokratie, Vielfalt und Antirassismus** auseinandersetzen möchten.

---

## 🔗 **Weiterführende Links**

- [Jeff Dich – Hauptwebsite](https://jeff-dich.de/)
- [Jeff Dich – Spiele](https://jeff-dich.de/games/)
- [Kein Bier mit Nazis – Projektseite](https://jeff-dich.de/games/kein-bier-mit-nazis/)
- [Wir müssen reden – Hintergrundinfos](https://jeff-dich.de/games/kein-bier-mit-nazis/wir-muessen-reden/)

---

## 💬 **Feedback**

Gefällt dir das Spiel? Hast du **Vorschläge, Kritik oder Lob**?
✉️ **Schreib uns eine E-Mail** oder **erstelle ein Issue** auf GitHub!

---

**⭐ Wenn dir das Projekt gefällt, gib uns einen Stern auf GitHub!** 🌟
