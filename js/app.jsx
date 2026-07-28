const { useState, useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "headerColor": "#718075",
  "logoVariant": "weiss",
  "formWidth": 800
}/*EDITMODE-END*/;

/* ── Initial form state ───────────────────────────────────── */
const EMPTY_FORM = {
  vorname: '',
  name: '',
  adresse: '',
  plz: '',
  ort: '',
  geburtsdatum: '',
  vertragsbeginn: '',
  vertragsende: '',
  berufsgruppe: '',
  funktion: '',
  funktionFreitext: '',
  referenzfunktion: '',
  referenzfunktionFreitext: '',
  arbeitsort: '',
  beschaeftigungsgrad: 100,
  lohnart: 'monatslohn',
  jahreslohn: '',
  stundenansatz: '',
  nationalitaet: 'CH',
  diplomHerkunft: '',
};

/* ── field() helper — binds a form field to state ─────────── */
const field = (key, formData, errors, update) => ({
  value: formData[key],
  onChange: e => update(key, e.target.value),
  className: errors[key] ? 'error' : '',
});

/* ── App ──────────────────────────────────────────────────── */
function App() {
  const [loading, setLoading]         = useState(false);
  const [errors, setErrors]           = useState({});
  const [apiError, setApiError]       = useState('');
  const [infoOpen, setInfoOpen]       = useState(false);
  const [docUrl, setDocUrl]           = useState(null);
  const [docFilename, setDocFilename] = useState('');
  const [formData, setFormData]       = useState(EMPTY_FORM);
  const [t, setTweak]                 = useTweaks(TWEAK_DEFAULTS);

  const headerColor = t.headerColor;
  const logoSrc     = t.logoVariant === 'weiss'
    ? 'assets/PSG_Logo_neg_RGB.svg'
    : 'assets/PSG_Logo_schwarz_RGB.svg';
  const maxWidth    = t.formWidth;

  /* ── State update with cascading resets ─────────────────── */
  const update = (key, val) => {
    setFormData(prev => {
      const next = { ...prev, [key]: val };
      if (key === 'berufsgruppe') {
        next.funktion = '';
        next.funktionFreitext = '';
        next.referenzfunktion = '';
        next.referenzfunktionFreitext = '';
        next.diplomHerkunft = '';
      }
      if (key === 'funktion') {
        next.referenzfunktion = '';
        next.referenzfunktionFreitext = '';
      }
      return next;
    });
    setErrors(prev => { const e = { ...prev }; delete e[key]; return e; });
  };

  /* ── Auto-select when only one option is available ────────── */
  useEffect(() => {
    const fns = getFunktionen(formData.berufsgruppe);
    if (fns.length === 1 && formData.funktion !== fns[0]) update('funktion', fns[0]);
  }, [formData.berufsgruppe]);

  useEffect(() => {
    const refs = getReferenz(formData.funktion === '__andere__' ? '' : formData.funktion);
    if (refs.length === 1 && formData.referenzfunktion !== refs[0]) update('referenzfunktion', refs[0]);
  }, [formData.funktion]);

  /* ── Validation ─────────────────────────────────────────── */
  const validate = () => {
    const e = {};
    if (!formData.vorname.trim())      e.vorname      = 'Pflichtfeld';
    if (!formData.name.trim())         e.name         = 'Pflichtfeld';
    if (!formData.adresse.trim())      e.adresse      = 'Pflichtfeld';
    if (!formData.plz.trim())          e.plz          = 'Pflichtfeld';
    if (!formData.ort.trim())          e.ort          = 'Pflichtfeld';
    if (!formData.geburtsdatum)        e.geburtsdatum = 'Pflichtfeld';
    if (!formData.vertragsbeginn)      e.vertragsbeginn = 'Pflichtfeld';
    if (!formData.funktion)            e.funktion     = 'Pflichtfeld';
    if (!formData.referenzfunktion)    e.referenzfunktion = 'Pflichtfeld';
    if (!formData.arbeitsort)          e.arbeitsort   = 'Pflichtfeld';
    if (formData.lohnart === 'monatslohn'  && !formData.jahreslohn)    e.jahreslohn    = 'Pflichtfeld';
    if (formData.lohnart === 'stundenlohn' && !formData.stundenansatz) e.stundenansatz = 'Pflichtfeld';
    return e;
  };

  /* ── Submit → POST to backend ───────────────────────────── */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      const el = document.querySelector(`[data-field="${Object.keys(errs)[0]}"]`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setErrors({});
    setApiError('');
    setDocUrl(null);
    setLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error(`Server-Fehler: ${res.status}`);

      const blob = await res.blob();
      const url  = URL.createObjectURL(blob);
      const cd   = res.headers.get('Content-Disposition') || '';
      const match = cd.match(/filename="?([^"]+)"?/);
      const filename = match
        ? match[1]
        : `Arbeitsvertrag_${formData.vorname}_${formData.name}.docx`;

      setDocUrl(url);
      setDocFilename(filename);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /* ── Reset form ─────────────────────────────────────────── */
  const handleReset = () => {
    setDocUrl(null);
    setDocFilename('');
    setErrors({});
    setApiError('');
    setFormData(EMPTY_FORM);
  };

  const f = (key) => field(key, formData, errors, update);
  const sliderPct = formData.beschaeftigungsgrad;

  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column' }}>

      {/* ── Header ── */}
      <header style={{ background:headerColor, position:'sticky', top:0, zIndex:100 }}>
        <div style={{ maxWidth, margin:'0 auto', padding:'16px 24px', display:'flex', alignItems:'center', gap:20 }}>
          <img src={logoSrc} height="34" alt="Psychiatrie St. Gallen" style={{ display:'block' }} />
          <div style={{ flex:1 }}>
            <div style={{ fontSize:17, fontWeight:600, color:'#fff', letterSpacing:'-0.01em' }}>Neuer Arbeitsvertrag</div>
            <div style={{ fontSize:12, color:'rgba(255,255,255,0.65)', marginTop:1 }}>Psychiatrie St. Gallen — Personalwesen</div>
          </div>
          <button
            type="button"
            onClick={() => setInfoOpen(true)}
            title="Informationen"
            style={{ background:'rgba(255,255,255,0.15)', border:'1px solid rgba(255,255,255,0.25)', borderRadius:'50%', width:34, height:34, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', flexShrink:0, transition:'background 200ms ease' }}
            onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.25)'}
            onMouseLeave={e => e.currentTarget.style.background='rgba(255,255,255,0.15)'}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
              <line x1="12" y1="12" x2="12" y2="16"></line>
            </svg>
          </button>
        </div>
      </header>

      <InfoModal open={infoOpen} onClose={() => setInfoOpen(false)} />

      {/* ── Two-column layout: form + preview ── */}
      <main style={{ flex:1, width:'100%', maxWidth: maxWidth + 360, margin:'0 auto', padding:'40px 24px 80px', display:'grid', gridTemplateColumns:'1fr 320px', gap:32, alignItems:'start' }}>
        <div>
          <form onSubmit={handleSubmit} noValidate>

            {/* ─ Persönliche Angaben ─ */}
            <Card title="Persönliche Angaben">
              <Row>
                <Field label="Vorname" required error={errors.vorname}>
                  <input type="text" {...f('vorname')} placeholder="Hans" data-field="vorname" />
                </Field>
                <Field label="Name" required error={errors.name}>
                  <input type="text" {...f('name')} placeholder="Muster" data-field="name" />
                </Field>
              </Row>
              <Field label="Adresse" required error={errors.adresse}>
                <input type="text" {...f('adresse')} placeholder="Musterstrasse 12" data-field="adresse" />
              </Field>
              <Row>
                <Field label="PLZ" required error={errors.plz} style={{ flex:'0 0 120px' }}>
                  <input type="text" {...f('plz')} placeholder="9000" data-field="plz" />
                </Field>
                <Field label="Ort" required error={errors.ort}>
                  <input type="text" {...f('ort')} placeholder="St. Gallen" data-field="ort" />
                </Field>
              </Row>
              <Row>
                <Field label="Geburtsdatum" required error={errors.geburtsdatum}>
                  <input type="date" {...f('geburtsdatum')} data-field="geburtsdatum" />
                </Field>
                <div style={{ flex:1 }} />
              </Row>
            </Card>

            {/* ─ Anstellungsdetails ─ */}
            <Card title="Anstellungsdetails">
              <Row>
                <Field label="Vertragsbeginn" required error={errors.vertragsbeginn}>
                  <input type="date" {...f('vertragsbeginn')} data-field="vertragsbeginn" />
                </Field>
                <Field label="Vertragsende" hint="Leer lassen bei unbefristetem Vertrag" error={errors.vertragsende}>
                  <input type="date" {...f('vertragsende')} data-field="vertragsende" />
                </Field>
              </Row>
              <Field label="Berufsgruppe" required error={errors.berufsgruppe}>
                <select value={formData.berufsgruppe} onChange={e => update('berufsgruppe', e.target.value)} className={errors.berufsgruppe ? 'error' : ''} data-field="berufsgruppe">
                  <option value="">Bitte wählen…</option>
                  {BERUFSGRUPPEN.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </Field>
              <Field label="Funktion" required error={errors.funktion}>
                <select {...f('funktion')} data-field="funktion">
                  <option value="">Bitte wählen…</option>
                  {getFunktionen(formData.berufsgruppe).map(fn => <option key={fn} value={fn}>{fn}</option>)}
                  <option value="__andere__">Andere…</option>
                </select>
                {formData.funktion === '__andere__' && (
                  <input type="text" value={formData.funktionFreitext || ''} onChange={e => update('funktionFreitext', e.target.value)} placeholder="Funktion eingeben…" style={{ marginTop:8 }} />
                )}
              </Field>
              <Field label="Referenzfunktion" required error={errors.referenzfunktion}>
                <select {...f('referenzfunktion')} data-field="referenzfunktion">
                  <option value="">Bitte wählen…</option>
                  {getReferenz(formData.funktion === '__andere__' ? '' : formData.funktion).map(r => <option key={r} value={r}>{r}</option>)}
                  <option value="__andere__">Andere…</option>
                </select>
                {formData.referenzfunktion === '__andere__' && (
                  <input type="text" value={formData.referenzfunktionFreitext || ''} onChange={e => update('referenzfunktionFreitext', e.target.value)} placeholder="Referenzfunktion eingeben…" style={{ marginTop:8 }} />
                )}
              </Field>
              <Field label="Arbeitsort" required error={errors.arbeitsort} style={{ maxWidth:340 }}>
                <select {...f('arbeitsort')} data-field="arbeitsort">
                  <option value="">Bitte wählen…</option>
                  {STANDORTE.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </Field>
            </Card>

            {/* ─ Beschäftigung & Lohn ─ */}
            <Card title="Beschäftigung & Lohn">
              <Field label={`Beschäftigungsgrad — ${sliderPct} %`}>
                <div style={{ paddingTop:8 }}>
                  <input
                    type="range"
                    min={0} max={100} step={5}
                    value={sliderPct}
                    onChange={e => update('beschaeftigungsgrad', Number(e.target.value))}
                    style={{ background: `linear-gradient(to right, #718075 ${sliderPct}%, #ebe9e5 ${sliderPct}%)` }}
                  />
                  <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, color:'#8c8a86', marginTop:6 }}>
                    <span>0 %</span><span>50 %</span><span>100 %</span>
                  </div>
                </div>
              </Field>
              <hr className="divider" />
              <Field label="Lohnart">
                <RadioGroup
                  name="lohnart"
                  value={formData.lohnart}
                  options={[
                    { value:'monatslohn',  label:'Monatslohn' },
                    { value:'stundenlohn', label:'Stundenlohn' },
                  ]}
                  onChange={val => update('lohnart', val)}
                />
              </Field>
              {formData.lohnart === 'monatslohn' && (
                <Field label="Jahreslohn Brutto (CHF)" required error={errors.jahreslohn} style={{ maxWidth:280 }}>
                  <input type="number" value={formData.jahreslohn} onChange={e => update('jahreslohn', e.target.value)} className={errors.jahreslohn ? 'error' : ''} placeholder="z. B. 85000" min={0} data-field="jahreslohn" />
                </Field>
              )}
              {formData.lohnart === 'stundenlohn' && (
                <Field label="Stundenansatz (CHF / h)" required error={errors.stundenansatz} style={{ maxWidth:280 }}>
                  <input type="number" value={formData.stundenansatz} onChange={e => update('stundenansatz', e.target.value)} className={errors.stundenansatz ? 'error' : ''} placeholder="z. B. 45.00" min={0} step="0.05" data-field="stundenansatz" />
                </Field>
              )}
            </Card>

            {/* ─ Weitere Angaben ─ */}
            <div className="section-divider"><span>Weitere Angaben</span></div>
            <Card>
              <Field label="Nationalität">
                <RadioGroup
                  name="nationalitaet"
                  value={formData.nationalitaet}
                  options={[
                    { value:'CH',       label:'Schweiz (CH)' },
                    { value:'EU/EFTA',  label:'EU / EFTA' },
                    { value:'Weitere',  label:'Weitere' },
                  ]}
                  onChange={val => update('nationalitaet', val)}
                />
              </Field>
              {formData.berufsgruppe === 'Pflege & Betreuung' &&
               ['Dipl. Pflegefachperson','Fachperson Pflege & Betreuung','Pflege- & Betreuungsassistenz'].includes(formData.funktion) && (
                <Field label="Diplom / Ausbildungsabschluss">
                  <RadioGroup
                    name="diplomHerkunft"
                    value={formData.diplomHerkunft}
                    options={[
                      { value:'CH',            label:'Schweizer Diplom (CH)' },
                      { value:'auslaendisch',  label:'Ausländisches Diplom' },
                    ]}
                    onChange={val => update('diplomHerkunft', val)}
                  />
                </Field>
              )}
            </Card>

            {/* ─ API Error ─ */}
            {apiError && (
              <div style={{ background:'#fef2f2', border:'1px solid #fca5a5', borderRadius:6, padding:'12px 16px', fontSize:14, color:'#b94040', marginBottom:16 }}>
                {apiError}
              </div>
            )}

            {/* ─ Submit ─ */}
            <div style={{ display:'flex', justifyContent:'flex-end', paddingTop:8 }}>
              <button
                type="submit"
                disabled={loading}
                style={{ background: loading ? '#9aaba0' : '#718075', color:'#fff', border:'none', borderRadius:4, padding:'14px 36px', fontSize:16, fontWeight:600, letterSpacing:'-0.01em', transition:'background 200ms ease', display:'flex', alignItems:'center', gap:10 }}
              >
                {loading && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ animation:'spin 1s linear infinite' }}>
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                )}
                {loading ? 'Wird übermittelt…' : 'Vertrag generieren'}
              </button>
            </div>

          </form>
        </div>

        {/* ── Preview panel (right column) ── */}
        <PreviewPanel
          loading={loading}
          docUrl={docUrl}
          docFilename={docFilename}
          onReset={handleReset}
        />
      </main>

      {/* ── Footer ── */}
      <footer style={{ background:headerColor, color:'rgba(255,255,255,0.6)', textAlign:'center', padding:'18px 24px', fontSize:13 }}>
        Psychiatrie St. Gallen ·{' '}
        <a href="https://www.psychiatrie-sg.ch" style={{ color:'rgba(255,255,255,0.85)' }}>psychiatrie-sg.ch</a>
        {' '}· Datenschutz
      </footer>

      {/* ── Design tweaks panel ── */}
      <TweaksPanel>
        <TweakColor  label="Header-Farbe" value={t.headerColor} onChange={v => setTweak('headerColor', v)} />
        <TweakRadio  label="Logo" value={t.logoVariant} options={['weiss','schwarz']} onChange={v => setTweak('logoVariant', v)} />
        <TweakSlider label="Formular-Breite" value={t.formWidth} min={560} max={1000} step={20} unit="px" onChange={v => setTweak('formWidth', v)} />
      </TweaksPanel>
    </div>
  );
}

/* ── Mount ────────────────────────────────────────────────── */
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));
