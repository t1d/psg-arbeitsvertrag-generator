'use strict';

const express       = require('express');
const fs            = require('fs');
const path          = require('path');
const PizZip        = require('pizzip');
const Docxtemplater = require('docxtemplater');

const router = express.Router();

const TEMPLATE_PATH = path.resolve(
  __dirname,
  '..',
  process.env.TEMPLATE_PATH || 'templates/Arbeitsvertrag_Vorlage.docx'
);

/**
 * POST /api/arbeitsvertrag/erstellen
 *
 * Body (JSON):
 * {
 *   vorname, name, adresse, plz, ort, geburtsdatum,
 *   vertragsbeginn, vertragsende,
 *   berufsgruppe, funktion, funktionFreitext,
 *   referenzfunktion, referenzfunktionFreitext,
 *   arbeitsort,
 *   beschaeftigungsgrad,            // number 0–100
 *   lohnart,                        // "monatslohn" | "stundenlohn"
 *   jahreslohn, stundenansatz,
 *   nationalitaet,                  // "CH" | "EU/EFTA" | "Weitere"
 *   diplomHerkunft                  // "CH" | "auslaendisch" | ""
 * }
 *
 * Response: application/vnd.openxmlformats-officedocument.wordprocessingml.document
 * Header:   Content-Disposition: attachment; filename="Arbeitsvertrag_<name>.docx"
 */
router.post('/erstellen', (req, res, next) => {
  try {
    const data = req.body;

    // ── Basic validation ──────────────────────────────────────
    const required = ['vorname', 'name', 'adresse', 'plz', 'ort', 'geburtsdatum', 'vertragsbeginn'];
    const missing  = required.filter(k => !data[k]);
    if (missing.length > 0) {
      return res.status(400).json({ error: 'Fehlende Pflichtfelder', fields: missing });
    }

    // ── Load Word template ────────────────────────────────────
    if (!fs.existsSync(TEMPLATE_PATH)) {
      return res.status(500).json({
        error: 'Word-Vorlage nicht gefunden',
        hint:  `Vorlage erwartet unter: ${TEMPLATE_PATH}`,
      });
    }

    const templateBuffer = fs.readFileSync(TEMPLATE_PATH);
    const zip            = new PizZip(templateBuffer);
    const doc            = new Docxtemplater(zip, {
      paragraphLoop: true,
      linebreaks:    true,
    });

    // ── Build template variables ──────────────────────────────
    // These must match the {placeholder} tags in the Word template.
    const funktion         = data.funktion === '__andere__'
      ? data.funktionFreitext
      : data.funktion;
    const referenzfunktion = data.referenzfunktion === '__andere__'
      ? data.referenzfunktionFreitext
      : data.referenzfunktion;

    doc.render({
      vorname:            data.vorname,
      name:               data.name,
      adresse:            data.adresse,
      plz:                data.plz,
      ort:                data.ort,
      geburtsdatum:       data.geburtsdatum,
      vertragsbeginn:     data.vertragsbeginn,
      vertragsende:       data.vertragsende || '–',
      berufsgruppe:       data.berufsgruppe,
      funktion,
      referenzfunktion,
      arbeitsort:         data.arbeitsort,
      beschaeftigungsgrad: `${data.beschaeftigungsgrad} %`,
      lohnart:            data.lohnart === 'monatslohn' ? 'Monatslohn' : 'Stundenlohn',
      jahreslohn:         data.jahreslohn    ? `CHF ${data.jahreslohn}` : '',
      stundenansatz:      data.stundenansatz ? `CHF ${data.stundenansatz} / h` : '',
      nationalitaet:      data.nationalitaet,
      diplomHerkunft:     data.diplomHerkunft === 'CH' ? 'Schweizer Diplom' : data.diplomHerkunft === 'auslaendisch' ? 'Ausländisches Diplom' : '',
    });

    // ── Return the generated .docx ────────────────────────────
    const outputBuffer = doc.getZip().generate({ type: 'nodebuffer' });
    const filename     = `Arbeitsvertrag_${data.vorname}_${data.name}.docx`.replace(/\s+/g, '_');

    res.set({
      'Content-Type':        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Content-Length':      outputBuffer.length,
    });
    res.send(outputBuffer);

  } catch (err) {
    next(err);
  }
});

module.exports = router;
