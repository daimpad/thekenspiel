# 📖 WordPress Einbindungsanleitung – "Kein Bier mit Nazis"

**🎯 Ziel:** Das Spiel in eine WordPress-Seite oder einen Beitrag einbinden, sodass es **direkt spielbar** ist und alle Medien (Fonts, Audio, Video) von `jeff-dich.de` geladen werden.

---

## 📌 **Voraussetzungen**
✅ **WordPress-Installation** (Selbstgehostet oder WordPress.com mit Custom HTML)
✅ **Zugang zum WordPress-Editor** (Gutenberg oder Classic Editor)
✅ **Rechte, um Custom HTML/JavaScript einzufügen**

---

## 🚀 **Methode 1: Einbindung als Custom HTML-Block (Empfohlen)**

### **Schritt 1: Kopiere den Code aus `index.wordpress.html`**
1. Öffne die Datei [`index.wordpress.html`](index.wordpress.html) in diesem Repository.
2. **Kopiere den gesamten Inhalt** (`Strg + A` → `Strg + C`).

### **Schritt 2: Füge den Code in WordPress ein**
#### **Option A: Gutenberg-Editor (Block-Editor)**
1. **Erstelle eine neue Seite** oder bearbeite eine bestehende.
2. Klicke auf **"+" (Block hinzufügen)**.
3. Suche nach **"Custom HTML"** und füge den Block ein.
4. **Füge den kopierten Code ein** (`Strg + V`).
5. **Veröffentliche** die Seite.

#### **Option B: Classic Editor**
1. **Erstelle eine neue Seite** oder bearbeite eine bestehende.
2. Wechsle in den **Text-Modus** (nicht Visuell!).
3. **Füge den kopierten Code ein** (`Strg + V`).
4. **Veröffentliche** die Seite.

---

## 🚀 **Methode 2: Einbindung als externe HTML-Datei**

Falls du den Code **nicht direkt in WordPress einfügen** möchtest, kannst du die `index.wordpress.html` auf deinen Server hochladen und in WordPress als **iFrame** einbinden.

### **Schritt 1: Lade `index.wordpress.html` auf deinen Server hoch**
1. Lade die Datei [`index.wordpress.html`](index.wordpress.html) herunter.
2. Lade sie in dein **WordPress-Verzeichnis** hoch (z. B. `/wp-content/uploads/thekenspiel/index.html`).

### **Schritt 2: Binde die Datei als iFrame ein**
1. **Erstelle eine neue Seite** in WordPress.
2. Füge einen **Custom HTML-Block** ein.
3. Nutze diesen Code (ersetze die URL mit deinem Pfad):
   ```html
   <div style="width: 100%; height: 100vh;">
       <iframe 
           src="/wp-content/uploads/thekenspiel/index.html" 
           style="width: 100%; height: 100%; border: none;" 
           allow="autoplay; fullscreen" 
           allowfullscreen>
       </iframe>
   </div>
   ```
4. **Veröffentliche** die Seite.

---

## 🚀 **Methode 3: Einbindung als Shortcode (für Entwickler)**

Falls du **häufiger Spiele einbinden** möchtest, kannst du einen **Custom Shortcode** erstellen.

### **Schritt 1: Füge diesen Code in deine `functions.php` ein**
1. Gehe zu **WordPress-Dashboard → Design → Theme-Editor → `functions.php`**.
2. Füge am Ende der Datei diesen Code ein:
   ```php
   function thekenspiel_shortcode() {
       ob_start();
       // Hier den Inhalt von index.wordpress.html einfügen
       echo '<!DOCTYPE html>
       <html lang="de">
       <head>
           <meta charset="UTF-8">
           <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
           <title>Kein Bier mit Nazis</title>
           <link rel="preload" href="https://jeff-dich.de/wp-content/uploads/et-fonts/Alata-Regular.ttf" as="font" type="font/ttf" crossorigin>
           <link rel="preload" href="https://jeff-dich.de/wp-content/uploads/Kneipe-2.mp4" as="video" type="video/mp4">
           <link rel="preload" href="https://jeff-dich.de/wp-content/uploads/keinbiermitnazistrack_leiser.mp3" as="audio" type="audio/mpeg">
           <style>
               /* Hier den CSS-Teil aus index.wordpress.html einfügen */
           </style>
       </head>
       <body>
           <!-- Hier den Body-Teil aus index.wordpress.html einfügen -->
       </body>
       </html>';
       return ob_get_clean();
   }
   add_shortcode('thekenspiel', 'thekenspiel_shortcode');
   ```
3. **Speichere** die Änderungen.

### **Schritt 2: Nutze den Shortcode in WordPress**
1. **Erstelle eine neue Seite** oder bearbeite eine bestehende.
2. Füge den Shortcode ein:
   ```
   [thekenspiel]
   ```
3. **Veröffentliche** die Seite.

---

## ⚠️ **Wichtige Hinweise für WordPress**

### **1. CORS-Probleme vermeiden**
- Die Medien (Fonts, Audio, Video) werden von **`jeff-dich.de`** geladen.
- **Falls die Font nicht geladen wird**, kann das an **CORS-Headern** liegen.
- **Lösung**: Nutze die **`index.wordpress.html` mit externen Pfaden** – die sollte funktionieren, da `jeff-dich.de` die Dateien bereitstellt.

### **2. Autoplay für Videos**
- Moderne Browser **blockieren Autoplay für Videos ohne `muted`**.
- In der `index.wordpress.html` ist bereits `muted` und `playsinline` gesetzt → **sollte funktionieren**.

### **3. Mobile Optimierung**
- Das Spiel ist **responsive** und funktioniert auf **Smartphones/Tablets**.
- **Touch-Steuerung** ist aktiviert.
- **Safe-Area** wird unterstützt (für iPhones mit Notch).

### **4. Performance**
- Die Medien werden **vorgeladen** (`preload`), um Ladezeiten zu verkürzen.
- **Empfehlung**: Teste das Spiel auf einer **schnellen Verbindung**, da die Medien ~5–10 MB groß sind.

---

## 🔧 **Fehlerbehebung**

| **Problem** | **Ursache** | **Lösung** |
|-------------|-------------|------------|
| **Nur grüner Hintergrund** | JavaScript wird blockiert | Prüfe, ob WordPress Scripts blockiert (z. B. durch Plugins wie "Disable Scripts") |
| **Keine Font geladen** | CORS-Problem | Nutze die `index.wordpress.html` mit externen Pfaden |
| **Kein Sound** | Autoplay blockiert | Browser-Einstellungen prüfen (Sound ist standardmäßig an) |
| **Video wird nicht abgespielt** | Autoplay blockiert | `muted` und `playsinline` sind gesetzt – sollte funktionieren |
| **Buttons reagieren nicht** | JavaScript-Fehler | Öffne die **Browser-Konsole (F12)** und prüfe auf Fehler |
| **Spiel startet nicht** | Missing `index.html` | Stelle sicher, dass der **volle Code** kopiert wurde |

---

## 📊 **Empfohlene WordPress-Plugins für bessere Einbindung**

| **Plugin** | **Zweck** | **Link** |
|-----------|-----------|----------|
| **Custom HTML Widget** | Einfaches Einfügen von HTML/JS | [WordPress.org](https://wordpress.org/plugins/custom-html-widget/) |
| **Insert Headers and Footers** | Skripte im `<head>` oder `<footer>` einbinden | [WordPress.org](https://wordpress.org/plugins/insert-headers-and-footers/) |
| **Asset CleanUp** | Unnötige Skripte deaktivieren (falls Konflikte) | [WordPress.org](https://wordpress.org/plugins/wp-asset-clean-up/) |

---

## 🎨 **Anpassungen für WordPress**

### **1. Größe anpassen**
Falls das Spiel zu groß oder zu klein ist, kannst du es mit **CSS** anpassen:
```html
<div style="width: 100%; max-width: 800px; margin: 0 auto;">
    <!-- Hier den Code aus index.wordpress.html einfügen -->
</div>
```

### **2. Hintergrundfarbe anpassen**
Falls der grüne Hintergrund nicht zu deinem WordPress-Theme passt, kannst du ihn ändern:
```css
html, body {
    background-color: #002808; /* Original: Dunkelgrün */
    /* Alternative Farben: */
    /* background-color: #ffffff; */ /* Weiß */
    /* background-color: #f0f0f0; */ /* Hellgrau */
}
```

### **3. Spiel in einem Container einbetten**
Falls du das Spiel **neben anderen Inhalten** anzeigen möchtest:
```html
<div style="display: flex; gap: 20px; align-items: flex-start;">
    <div style="flex: 1;">
        <!-- Hier anderen Inhalt einfügen (z. B. Text) -->
        <h2>Spielanleitung</h2>
        <p>Reagiere auf die Sprüche der Gäste...</p>
    </div>
    <div style="flex: 1;">
        <!-- Hier den Code aus index.wordpress.html einfügen -->
    </div>
</div>
```

---

## 📌 **Beispiel: Vollständige Einbindung in WordPress**

### **Schritt 1: Erstelle eine neue Seite**
- Titel: **"Kein Bier mit Nazis – Das Spiel"**
- Permalink: `/spiel/` oder `/kein-bier-mit-nazis/`

### **Schritt 2: Füge den Custom HTML-Block ein**
```html
<!-- Kein Bier mit Nazis - Spiel -->
<div style="width: 100%; max-width: 1200px; margin: 0 auto; padding: 20px;">
    <!-- Hier den gesamten Inhalt von index.wordpress.html einfügen -->
    <!--[IFRAME FALLBACK]-->
    <!-- Falls das Spiel nicht funktioniert, kannst du stattdessen einen iFrame nutzen: -->
    <!-- <iframe src="/pfad/zur/index.wordpress.html" style="width: 100%; height: 80vh; border: none;" allow="autoplay; fullscreen"></iframe> -->
</div>
```

### **Schritt 3: Füge eine Beschreibung hinzu**
```html
<h2 style="text-align: center; color: #e9b628;">🍺 Kein Bier mit Nazis</h2>
<p style="text-align: center; font-size: 1.2em; margin-bottom: 20px;">
    Ein Reaktionsspiel zur politischen Bildung. Zeige Haltung am Tresen!
</p>
```

---

## 🔗 **Verlinkung zur Projektseite**

Falls du einen **Link zur Projektseite** von Jeff Dich einbinden möchtest:
```html
<p style="text-align: center; margin-top: 20px;">
    <a href="https://jeff-dich.de/games/kein-bier-mit-nazis/wir-muessen-reden/" 
       style="color: #e9b628; text-decoration: none; border-bottom: 1px solid #e9b628;">
        Mehr über das Projekt erfahren
    </a>
</p>
```

---

## 📥 **Alternative: Download & Selbsthosting**

Falls du die **Medien-Dateien selbst hosten** möchtest (z. B. auf deinem eigenen Server):

1. **Lade alle Medien-Dateien** aus dem `media/`-Ordner herunter.
2. **Lade sie auf deinen Server** hoch (z. B. `/wp-content/uploads/thekenspiel/media/`).
3. **Ersetze in `index.wordpress.html` alle `jeff-dich.de`-Pfade** durch deine eigenen:
   ```bash
   # Beispiel für sed (Linux/Mac)
   sed -i 's|https://jeff-dich.de/wp-content/uploads/|/wp-content/uploads/thekenspiel/media/|g' index.wordpress.html
   ```
4. **Binde die angepasste Datei in WordPress ein** (wie oben beschrieben).

---

## 💡 **Tipps für bessere Performance**

1. **Cache-Plugins nutzen** (z. B. **WP Rocket**, **W3 Total Cache**) → Beschleunigt das Laden der Medien.
2. **Lazy Loading deaktivieren** für die Spiel-Seite (falls das Spiel nicht startet).
3. **Skripte optimieren** → Falls WordPress andere Skripte blockiert, deaktiviere sie für diese Seite.
4. **CDN nutzen** (z. B. **Cloudflare**) → Beschleunigt das Laden der externen Medien.

---

## 🎯 **Zusammenfassung: Schnellanleitung**

| **Schritt** | **Aktion** | **Ergebnis** |
|-------------|------------|--------------|
| 1 | Kopiere den Inhalt von [`index.wordpress.html`](index.wordpress.html) | Code ist bereit |
| 2 | Füge einen **Custom HTML-Block** in WordPress ein | Spiel ist eingebunden |
| 3 | Veröffentliche die Seite | Spiel ist live |
| 4 | Teste auf **Desktop & Mobile** | Funktioniert überall |

---

## ❓ **Häufige Fragen (FAQ)**

### **🔹 Warum funktioniert das Spiel nicht in WordPress?**
- **Mögliche Ursache 1**: WordPress blockiert JavaScript.
  **Lösung**: Nutze einen **Custom HTML-Block** oder deaktiviere Script-Blocker-Plugins.

- **Mögliche Ursache 2**: CORS-Problem mit der Font.
  **Lösung**: Nutze die `index.wordpress.html` mit externen Pfaden – die sollte funktionieren.

- **Mögliche Ursache 3**: Autoplay wird blockiert.
  **Lösung**: Das Spiel nutzt `muted` und `playsinline` – sollte in modernen Browsern funktionieren.

### **🔹 Kann ich das Spiel in einem Popup öffnen?**
Ja! Nutze einen **Modal-Dialog** (z. B. mit einem Plugin wie **Elementor** oder **Popup Maker**).

### **🔹 Kann ich das Spiel in mehrere Seiten einbinden?**
Ja! Kopiere einfach den **Custom HTML-Block** auf jede Seite, auf der das Spiel erscheinen soll.

### **🔹 Funktioniert das Spiel auf allen Browsern?**
✅ **Ja**, aber:
- **Chrome/Firefox/Edge/Safari**: Voll unterstützt.
- **Mobile Browser**: Funktioniert mit Touch-Steuerung.
- **IE11**: **Nicht unterstützt** (nutze moderne Browser).

### **🔹 Kann ich das Spiel anpassen (Farben, Texte, etc.)?**
Ja! Du kannst den **CSS-Teil** in der `index.wordpress.html` anpassen:
- Farben ändern (z. B. `--darkgreen`, `--yellow`, `--red`)
- Texte anpassen (z. B. Überschriften, Anleitungen)
- Schwierigkeitsstufen anpassen (im JavaScript-Teil)

---

## 🙏 **Support & Feedback**

Falls du **Probleme** hast oder **Feedback** geben möchtest:
- **GitHub Issues**: [https://github.com/daimpad/thekenspiel/issues](https://github.com/daimpad/thekenspiel/issues)
- **Kontakt**: [Jeff Dich – Kontaktformular](https://jeff-dich.de/kontakt/)

---

## 🎉 **Fertig!**

Jetzt kannst du das Spiel **einfach in WordPress einbinden** und es sollte **sofort funktionieren**! 🚀

**Viel Spaß mit "Kein Bier mit Nazis"!** 🍺
