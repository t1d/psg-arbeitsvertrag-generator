/* ── Standorte ────────────────────────────────────────────── */
const STANDORTE = [
  'Wil', 'St. Gallen', 'Heerbrugg', 'Pfäfers',
  'Rapperswil', 'Rorschach', 'Sargans', 'Uznach', 'Wattwil',
];

/* ── Berufsgruppen ────────────────────────────────────────── */
const BERUFSGRUPPEN = [
  'Verwaltung',
  'Ärzteschaft',
  'Psychologie',
  'Therapie',
  'Pflege & Betreuung',
  'Soziales',
  'Medizintechnik',
  'Handwerk, Technik & Betrieb',
];

/* ── Funktionen je Berufsgruppe ───────────────────────────── */
const FUNKTIONEN_BY_GRUPPE = {
  'Verwaltung': [
    'Leitung Fachbereich', 'Leitung Sachbereich', 'Fachbearbeitung',
    'Administrative Sachbearbeitung', 'Technische Sachbearbeitung', 'Administrative Mitarbeit',
  ],
  'Ärzteschaft': [
    'Oberärztin/Oberarzt', 'Oberärztin/Oberarzt i.V.',
    'Assistenzärztin/Assistenzarzt', 'Fachärztin/Facharzt', 'Spitalfachärztin/Spitalfacharzt',
  ],
  'Psychologie': [
    'Leitung Psychologie', 'Oberpsychologie', 'Fachpsychologie', 'Assistenzpsychologie',
  ],
  'Therapie': [
    'Leitung Therapie', 'Spezialisierte Therapie', 'Diplomierte Therapie', 'Mitarbeit Therapie',
  ],
  'Pflege & Betreuung': [
    'Leitung Pflege & Betreuung', 'Pflegeexpertin/experte', 'Dipl. Pflegefachperson',
    'Fachperson Pflege & Betreuung', 'Pflege- & Betreuungsassistenz', 'Ausbildung in der Pflege',
  ],
  'Soziales': [
    'Leitung Betreuung & Soziales', 'Betreuung & Soziales',
  ],
  'Medizintechnik': [
    'Leitung Medizintechnik', 'Dipl. Biomedizinische Analytik', 'Mitarbeit Medizintechnik',
  ],
  'Handwerk, Technik & Betrieb': [
    'Leitung Handwerk, Technik & Betrieb', 'Handwerk, Technik & Betrieb',
    'Mitarbeit Handwerk, Technik u. Betrieb',
  ],
};

/* ── Referenzfunktionen je Funktion ───────────────────────── */
const REFERENZ_BY_FUNKTION = {
  'Leitung Fachbereich':              ['Leitung Fachbereich 1','Leitung Fachbereich 2','Leitung Fachbereich 3','Leitung Fachbereich 4','Leitung Fachbereich 5'],
  'Leitung Sachbereich':              ['Leitung Sachbereich 1','Leitung Sachbereich 2','Leitung Sachbereich 3'],
  'Fachbearbeitung':                  ['Fachbearbeitung 1','Fachbearbeitung 2','Fachbearbeitung 3','Fachbearbeitung 4','Fachbearbeitung 5'],
  'Administrative Sachbearbeitung':   ['Administrative Sachbearbeitung 1','Administrative Sachbearbeitung 2','Administrative Sachbearbeitung 3'],
  'Technische Sachbearbeitung':       ['Technische Sachbearbeitung 1','Technische Sachbearbeitung 2','Technische Sachbearbeitung 3'],
  'Administrative Mitarbeit':         ['Administrative Mitarbeit 1','Administrative Mitarbeit 2','Administrative Mitarbeit 3','Administrative Mitarbeit 4'],
  'Oberärztin/Oberarzt':              ['Oberärztin/Oberarzt 2'],
  'Oberärztin/Oberarzt i.V.':         ['Oberärztin/Oberarzt i.V. 1'],
  'Assistenzärztin/Assistenzarzt':    ['Assistenzärztin/Assistenzarzt 1'],
  'Fachärztin/Facharzt':              ['Fachärztin/Facharzt 1'],
  'Spitalfachärztin/Spitalfacharzt':  ['Spitalfachärztin/Spitalfacharzt 1'],
  'Leitung Psychologie':              ['Leitung Psychologie 1','Leitung Psychologie 2'],
  'Oberpsychologie':                  ['Fachpsychologie 3'],
  'Fachpsychologie':                  ['Fachpsychologie 2'],
  'Assistenzpsychologie':             ['Assistenzpsychologie'],
  'Leitung Therapie':                 ['Leitung Therapie 1','Leitung Therapie 2','Leitung Therapie 3'],
  'Spezialisierte Therapie':          ['Spezialisierte Therapie 1','Spezialisierte Therapie 2'],
  'Diplomierte Therapie':             ['Diplomierte Therapie 1','Diplomierte Therapie 2'],
  'Mitarbeit Therapie':               ['Mitarbeit Therapie 1','Mitarbeit Therapie 2','Mitarbeit Therapie 3','Mitarbeit Therapie 4'],
  'Leitung Pflege & Betreuung':       ['Leitung Pflege & Betreuung 1','Leitung Pflege & Betreuung 2','Leitung Pflege & Betreuung 3','Leitung Pflege & Betreuung 4','Leitung Pflege & Betreuung 5','Leitung Pflege & Betreuung 6'],
  'Pflegeexpertin/experte':           ['Pflegeexpertin/experte 1','Pflegeexpertin/experte 2','Pflegeexpertin/experte 3'],
  'Dipl. Pflegefachperson':           ['Dipl. Pflegefachperson 1','Dipl. Pflegefachperson 2','Dipl. Pflegefachperson 3'],
  'Fachperson Pflege & Betreuung':    ['Fachperson Pflege & Betreuung 1','Fachperson Pflege & Betreuung 2'],
  'Pflege- & Betreuungsassistenz':    ['Pflege- & Betreuungsassistenz 1','Pflege- & Betreuungsassistenz 2'],
  'Ausbildung in der Pflege':         ['Ausbildung in der Pflege 1','Ausbildung in der Pflege 2','Ausbildung in der Pflege 3'],
  'Leitung Betreuung & Soziales':     ['Leitung Betreuung & Soziales 1','Leitung Betreuung & Soziales 2','Leitung Betreuung & Soziales 3','Leitung Betreuung & Soziales 4'],
  'Betreuung & Soziales':             ['Betreuung & Soziales 1','Betreuung & Soziales 2','Betreuung & Soziales 3','Betreuung & Soziales 4','Betreuung & Soziales 5'],
  'Leitung Medizintechnik':           ['Leitung Medizintechnik 1','Leitung Medizintechnik 2'],
  'Dipl. Biomedizinische Analytik':   ['Dipl. Biomedizinische Analytik 1','Dipl. Biomedizinische Analytik 2'],
  'Mitarbeit Medizintechnik':         ['Mitarbeit Medizintechnik 1','Mitarbeit Medizintechnik 2','Mitarbeit Medizintechnik 3','Mitarbeit Medizintechnik 4','Mitarbeit Medizintechnik 5'],
  'Leitung Handwerk, Technik & Betrieb':       ['Leitung Handwerk, Technik & Betrieb 1','Leitung Handwerk, Technik & Betrieb 2','Leitung Handwerk, Technik & Betrieb 3','Leitung Handwerk, Technik & Betrieb 4','Leitung Handwerk, Technik & Betrieb 5'],
  'Handwerk, Technik & Betrieb':               ['Handwerk, Technik & Betrieb 1','Handwerk, Technik & Betrieb 2','Handwerk, Technik & Betrieb 3'],
  'Mitarbeit Handwerk, Technik u. Betrieb':    ['Mitarbeit Handwerk, Technik u. Betrieb 1','Mitarbeit Handwerk, Technik u. Betrieb 2','Mitarbeit Handwerk, Technik u. Betrieb 3','Mitarbeit Handwerk, Technik u. Betrieb 4'],
};

/* ── Lookup helpers ───────────────────────────────────────── */
const getFunktionen = (gruppe) => FUNKTIONEN_BY_GRUPPE[gruppe] || [];
const getReferenz   = (funktion) => REFERENZ_BY_FUNKTION[funktion] || [];

/* ── API endpoint ─────────────────────────────────────────── */
const API_URL = '/api/arbeitsvertrag/erstellen';
