#!/usr/bin/env node
/**
 * Erzeugt die WordPress-Varianten aus index.html.
 *
 *   node tools/build-wordpress.mjs
 *
 * Damit gibt es nur EINE Quelle (index.html). Früher waren index.html und
 * index.wordpress.html zwei 1.500-Zeilen-Kopien, die auseinanderlaufen konnten.
 *
 * Ergebnis:
 *   index.wordpress.html  – vollständiges HTML-Dokument mit absoluten Medien-URLs
 *                           (hochladen und per <iframe> einbinden)
 *   embed.wordpress.html  – reines Snippet ohne <html>/<head>/<body> für den
 *                           "Individuelles HTML"-Block (Custom HTML)
 */

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

// Basis-URL der Medien auf dem WordPress-Server.
// Anpassen, falls die Dateien woanders liegen.
const MEDIA_BASE = process.env.KBMN_MEDIA_BASE || "https://jeff-dich.de/wp-content/uploads/";
const FONT_URL = process.env.KBMN_FONT_URL || MEDIA_BASE + "et-fonts/Alata-Regular.ttf";

const GENERATED_NOTE =
    "GENERIERT AUS index.html – nicht direkt bearbeiten!\n" +
    "     Änderungen in index.html vornehmen und danach ausführen:\n" +
    "     node tools/build-wordpress.mjs";

function section(html, name) {
    const start = `<!-- KBMN:${name}-START`;
    const end = `<!-- KBMN:${name}-END -->`;
    const startIndex = html.indexOf(start);
    const endIndex = html.indexOf(end);
    if (startIndex === -1 || endIndex === -1) {
        throw new Error(`Abschnitt ${name} nicht in index.html gefunden.`);
    }
    const afterComment = html.indexOf("-->", startIndex) + 3;
    return html.slice(afterComment, endIndex).trim();
}

/** Setzt die Medienpfade im #kbmn-Container auf absolute URLs. */
function withRemoteMedia(markup) {
    for (const attribute of ["data-media-base", "data-font-url"]) {
        if (!markup.includes(attribute + '="')) {
            throw new Error(`Attribut ${attribute} nicht in index.html gefunden.`);
        }
    }
    return markup
        .replace(/data-media-base="[^"]*"/, `data-media-base="${MEDIA_BASE}"`)
        .replace(/data-font-url="[^"]*"/, `data-font-url="${FONT_URL}"`);
}

const source = await readFile(join(ROOT, "index.html"), "utf8");

const styleBlock = section(source, "STYLE");
const standaloneBlock = section(source, "STANDALONE");
const markupBlock = withRemoteMedia(section(source, "MARKUP"));
const scriptBlock = section(source, "SCRIPT");

// ---------------------------------------------------------------------------
// 1. Vollständiges Dokument (für Upload + <iframe>)
// ---------------------------------------------------------------------------
const standalone = `<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover, user-scalable=no">
    <meta name="description" content="Kein Bier mit Nazis – ein Reaktionsspiel zur politischen Bildung. Zeige Haltung am Tresen!">
    <meta name="theme-color" content="#002808">
    <title>Kein Bier mit Nazis</title>
    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🍺</text></svg>">
    <link rel="preload" href="${FONT_URL}" as="font" type="font/ttf" crossorigin>

    <!-- ${GENERATED_NOTE} -->

    ${styleBlock}

    ${standaloneBlock}
</head>
<body>

${markupBlock}

${scriptBlock}

</body>
</html>
`;

// ---------------------------------------------------------------------------
// 2. Snippet für den "Individuelles HTML"-Block
// ---------------------------------------------------------------------------
const embedFrame = `<style>
        /* Größe der Einbettung – hier anpassen, falls gewünscht. */
        #kbmn {
            width: 100%;
            max-width: 480px;
            margin: 0 auto;
            aspect-ratio: 9 / 16;
            max-height: 85vh;
            border-radius: 16px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
        }

        /* Fallback für Browser ohne aspect-ratio. */
        @supports not (aspect-ratio: 1 / 1) {
            #kbmn { height: 720px; }
        }
    </style>`;

const embed = `<!-- Kein Bier mit Nazis – Einbettung für WordPress ("Individuelles HTML")
     ${GENERATED_NOTE}

     Medien werden von ${MEDIA_BASE} geladen.
     Anderer Speicherort? Einfach data-media-base und data-font-url
     am <div id="kbmn"> unten anpassen. -->

${styleBlock}

    ${embedFrame}

${markupBlock}

${scriptBlock}
`;

await mkdir(ROOT, { recursive: true });
await writeFile(join(ROOT, "index.wordpress.html"), standalone, "utf8");
await writeFile(join(ROOT, "embed.wordpress.html"), embed, "utf8");

console.log("Erzeugt:");
console.log("  index.wordpress.html  (" + standalone.length + " Zeichen)");
console.log("  embed.wordpress.html  (" + embed.length + " Zeichen)");
console.log("  Medienbasis: " + MEDIA_BASE);
console.log("  Schriftart:  " + FONT_URL);
