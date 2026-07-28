/* ── Field ────────────────────────────────────────────────── */
function Field({ label, required, hint, error, children, style }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:4, flex:1, minWidth:160, ...style }}>
      {label && (
        <label style={{ fontSize:13, fontWeight:500, color:'#4a4845', display:'block' }}>
          {label}{required && <span style={{ color:'#b94040', marginLeft:3 }}>*</span>}
        </label>
      )}
      {children}
      {hint && !error && <div style={{ fontSize:12, color:'#8c8a86' }}>{hint}</div>}
      {error && <div style={{ fontSize:12, color:'#b94040' }}>{error}</div>}
    </div>
  );
}

/* ── Row ──────────────────────────────────────────────────── */
function Row({ children, gap = 16 }) {
  return <div style={{ display:'flex', gap, flexWrap:'wrap' }}>{children}</div>;
}

/* ── Card ─────────────────────────────────────────────────── */
function Card({ title, children, style }) {
  return (
    <div style={{ background:'#fff', border:'1px solid #ebe9e5', borderRadius:8, overflow:'hidden', marginBottom:20, ...style }}>
      {title && (
        <div style={{ padding:'16px 24px', borderBottom:'1px solid #ebe9e5', background:'#fafaf9' }}>
          <div style={{ fontFamily:"'Source Serif 4', serif", fontSize:17, fontWeight:600, color:'#1e1e1e' }}>{title}</div>
        </div>
      )}
      <div style={{ padding:'24px', display:'flex', flexDirection:'column', gap:16 }}>
        {children}
      </div>
    </div>
  );
}

/* ── RadioGroup ───────────────────────────────────────────── */
function RadioGroup({ name, value, options, onChange }) {
  return (
    <div style={{ display:'flex', gap:24, flexWrap:'wrap', paddingTop:4 }}>
      {options.map(opt => (
        <label key={opt.value} style={{ display:'flex', alignItems:'center', gap:8, cursor:'pointer', fontSize:15 }}>
          <input
            type="radio"
            name={name}
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
            style={{ accentColor:'#718075', width:17, height:17, cursor:'pointer' }}
          />
          {opt.label}
        </label>
      ))}
    </div>
  );
}

/* ── PreviewPanel ─────────────────────────────────────────── */
function PreviewPanel({ loading, docUrl, docFilename, onReset }) {
  return (
    <aside style={{ position:'sticky', top:80 }}>
      <div style={{ background:'#fff', border:'1px solid #ebe9e5', borderRadius:8, overflow:'hidden' }}>
        <div style={{ padding:'16px 20px', borderBottom:'1px solid #ebe9e5', background:'#fafaf9' }}>
          <div style={{ fontFamily:"'Source Serif 4', serif", fontSize:15, fontWeight:600, color:'#1e1e1e' }}>Generierter Vertrag</div>
        </div>
        <div style={{ padding:'24px' }}>
          {!docUrl && !loading && (
            <div style={{ textAlign:'center', padding:'32px 0' }}>
              <div style={{ width:52, height:52, background:'#f0f3f1', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8c8a86" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="12" y1="18" x2="12" y2="12"></line>
                  <line x1="9" y1="15" x2="15" y2="15"></line>
                </svg>
              </div>
              <p style={{ fontSize:13, color:'#8c8a86', lineHeight:1.6 }}>Füllen Sie das Formular aus und klicken Sie auf «Vertrag generieren».</p>
            </div>
          )}
          {loading && (
            <div style={{ textAlign:'center', padding:'32px 0' }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#718075" strokeWidth="2.5" strokeLinecap="round" style={{ animation:'spin 1s linear infinite', margin:'0 auto 16px', display:'block' }}>
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              <p style={{ fontSize:13, color:'#8c8a86' }}>Vertrag wird erstellt…</p>
            </div>
          )}
          {docUrl && !loading && (
            <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
              <div style={{ display:'flex', alignItems:'center', gap:12, background:'#f0f5f1', border:'1px solid #c8dccb', borderRadius:6, padding:'14px 16px' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#718075" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0 }}>
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:13, fontWeight:600, color:'#1e1e1e', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{docFilename}</div>
                  <div style={{ fontSize:12, color:'#718075', marginTop:2 }}>Word-Dokument bereit</div>
                </div>
              </div>
              <a
                href={docUrl}
                download={docFilename}
                style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, background:'#718075', color:'#fff', borderRadius:4, padding:'11px 0', fontSize:14, fontWeight:600, textDecoration:'none', transition:'background 200ms ease' }}
                onMouseEnter={e => e.currentTarget.style.background='#5f6e63'}
                onMouseLeave={e => e.currentTarget.style.background='#718075'}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                Herunterladen
              </a>
              <button
                type="button"
                onClick={onReset}
                style={{ background:'transparent', border:'1px solid #ebe9e5', borderRadius:4, padding:'9px 0', fontSize:13, color:'#6b6966', cursor:'pointer' }}
              >
                Neuen Vertrag erstellen
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

/* ── InfoModal ────────────────────────────────────────────── */
function InfoModal({ open, onClose }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.35)', zIndex:200, display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div onClick={e => e.stopPropagation()} style={{ background:'#fff', borderRadius:10, maxWidth:480, width:'100%', boxShadow:'0 8px 40px rgba(0,0,0,0.18)', overflow:'hidden' }}>
        <div style={{ background:'#718075', padding:'18px 24px', display:'flex', alignItems:'center', gap:12 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12.01" y2="8"></line>
            <line x1="12" y1="12" x2="12" y2="16"></line>
          </svg>
          <span style={{ fontSize:15, fontWeight:600, color:'#fff' }}>Informationen zum Tool</span>
        </div>
        <div style={{ padding:'24px' }}>
          <p style={{ fontSize:15, lineHeight:1.75, color:'#1e1e1e' }}>
            Mit dem Vertragserstellungstool der Psychiatrie St. Gallen ist es möglich, Arbeitsverträge zu erstellen.
          </p>
          <p style={{ fontSize:15, lineHeight:1.75, color:'#4a4845', marginTop:14 }}>
            Ausgenommen davon sind folgende Berufsgruppen:
          </p>
          <ul style={{ marginTop:10, paddingLeft:20, display:'flex', flexDirection:'column', gap:6 }}>
            {['Geschäftsleitungsmitglieder','Lernende','Studierende','Praktikanten','Ärzte ab Stufe Oberarzt mbF'].map(item => (
              <li key={item} style={{ fontSize:15, color:'#4a4845', lineHeight:1.5 }}>{item}</li>
            ))}
          </ul>
        </div>
        <div style={{ padding:'0 24px 24px', display:'flex', justifyContent:'flex-end' }}>
          <button type="button" onClick={onClose} style={{ background:'#718075', color:'#fff', border:'none', borderRadius:4, padding:'10px 24px', fontSize:15, fontWeight:500, cursor:'pointer' }}>
            Bestätigen
          </button>
        </div>
      </div>
    </div>
  );
}
