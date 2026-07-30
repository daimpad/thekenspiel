#!/usr/bin/env node
/**
 * Strukturpruefung der HTML-Dateien.
 *
 *   node tools/check.mjs
 *
 * Hintergrund: Ein einzelnes fehlendes </style> hat das komplette Spiel
 * unsichtbar gemacht – der Parser verschluckt dann das gesamte <body> als
 * CSS-Text. Der Fehler war in keiner Datei zu sehen und in keinem Diff
 * auffaellig. Diese Pruefung faengt genau solche Faelle ab.
 *
 * Ohne externe Abhaengigkeiten, laeuft in weniger als einer Sekunde.
 */

import { readFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const FILES = ["index.html", "index.wordpress.html", "embed.wordpress.html"];

// IDs, ohne die das Spiel nicht funktioniert.
const REQUIRED_IDS = [
    "kbmn", "kbmn-canvas", "kbmn-bg-video", "kbmn-start-screen", "kbmn-instr-screen",
    "kbmn-end-screen", "kbmn-highscore-overlay", "kbmn-pause-screen",
    "kbmn-btn-refuse", "kbmn-btn-discuss", "kbmn-btn-toast",
    "kbmn-score", "kbmn-points", "kbmn-timer", "kbmn-haltung-bar",
    "kbmn-sound-toggle", "kbmn-dark-mode-toggle"
];

const failures = [];

function fail(file, message) {
    failures.push(`${file}: ${message}`);
}

function countMatches(text, pattern) {
    return (text.match(pattern) || []).length;
}

/** Entfernt HTML-Kommentare – deren Inhalt ist kein Markup. */
function stripComments(html) {
    return html.replace(/<!--[\s\S]*?-->/g, "");
}

/** Entfernt <style>- und <script>-Bloecke samt Inhalt. */
function stripCodeBlocks(html) {
    return html
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}

for (const file of FILES) {
    let raw;
    try {
        raw = await readFile(join(ROOT, file), "utf8");
    } catch {
        fail(file, "Datei fehlt");
        continue;
    }

    // Kommentare zuerst entfernen: Beispiel-Markup in Kommentaren ist kein Markup.
    const html = stripComments(raw);

    // 1. Paarigkeit von <style> und <script> – der eigentliche Regressionstest.
    const openStyle = countMatches(html, /<style\b[^>]*>/gi);
    const closeStyle = countMatches(html, /<\/style\s*>/gi);
    if (openStyle !== closeStyle) {
        fail(file, `${openStyle}x <style>, aber ${closeStyle}x </style> – ` +
                   "ohne schliessendes Tag verschluckt der Parser den restlichen Inhalt");
    }

    const openScript = countMatches(html, /<script\b[^>]*>/gi);
    const closeScript = countMatches(html, /<\/script\s*>/gi);
    if (openScript !== closeScript) {
        fail(file, `${openScript}x <script>, aber ${closeScript}x </script>`);
    }

    // 2. Der Spiel-Container darf nicht in einem Code-Block liegen.
    const containerCount = countMatches(html, /<div\s+id="kbmn"/g);
    if (containerCount !== 1) {
        fail(file, `<div id="kbmn"> ${containerCount}x gefunden, erwartet: genau 1x`);
    }

    const outsideCode = stripCodeBlocks(html);
    if (!/<div\s+id="kbmn"/.test(outsideCode)) {
        fail(file, '<div id="kbmn"> liegt innerhalb eines <style>/<script>-Blocks ' +
                   "und wird vom Browser nie gerendert");
    }

    // 3. Alle benoetigten Elemente vorhanden.
    for (const id of REQUIRED_IDS) {
        if (!outsideCode.includes(`id="${id}"`)) {
            fail(file, `Element mit id="${id}" fehlt im Markup`);
        }
    }

    // 4. Inline-JavaScript muss syntaktisch gueltig sein.
    const scriptMatch = html.match(/<script\b[^>]*>([\s\S]*?)<\/script>/i);
    if (!scriptMatch) {
        fail(file, "kein Inline-Skript gefunden");
    } else {
        const temp = join(mkdtempSync(join(tmpdir(), "kbmn-")), "inline.js");
        writeFileSync(temp, scriptMatch[1]);
        try {
            execFileSync(process.execPath, ["--check", temp], { stdio: "pipe" });
        } catch (error) {
            const details = (error.stderr || "").toString().split("\n").slice(0, 4).join(" ");
            fail(file, "Syntaxfehler im Inline-Skript: " + details);
        }
    }

    // 5. Medienpfade konfiguriert.
    if (!/data-media-base="[^"]+"/.test(html) || !/data-font-url="[^"]+"/.test(html)) {
        fail(file, "data-media-base oder data-font-url fehlt bzw. ist leer");
    }
}

if (failures.length > 0) {
    console.error("Strukturpruefung fehlgeschlagen:\n");
    for (const failure of failures) {
        console.error("  ✗ " + failure);
    }
    process.exit(1);
}

console.log("Strukturpruefung bestanden (" + FILES.length + " Dateien).");
