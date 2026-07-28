'use strict';

const express  = require('express');
const cors     = require('cors');
const path     = require('path');

const arbeitsvertragRouter = require('./routes/arbeitsvertrag');

const app  = express();
const PORT = process.env.PORT || 3000;

/* ── Middleware ────────────────────────────────────────────── */
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

/* ── Serve frontend static files ───────────────────────────── */
// In development, open Arbeitsvertrag.html directly in the browser.
// In production, uncomment this to serve the frontend from the backend:
//
// app.use(express.static(path.join(__dirname, '..')));

/* ── API routes ─────────────────────────────────────────────── */
app.use('/api/arbeitsvertrag', arbeitsvertragRouter);

/* ── 404 fallback ───────────────────────────────────────────── */
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

/* ── Error handler ──────────────────────────────────────────── */
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Interner Serverfehler' });
});

/* ── Start ──────────────────────────────────────────────────── */
app.listen(PORT, () => {
  console.log(`PSG Arbeitsvertrag Backend läuft auf http://localhost:${PORT}`);
});
