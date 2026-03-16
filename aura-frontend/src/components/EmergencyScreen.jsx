export default function EmergencyScreen({ active, onBack }) {
  return (
    <div className={`screen ${active ? 'active' : ''}`}>
      <div className="bg-glow-sos"/>

      <div className="top-bar">
        <button className="icon-btn" onClick={onBack}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <span style={{ fontSize:13, fontWeight:700, letterSpacing:'.18em', color:'var(--text-muted)' }}>AURA</span>
        <div style={{ width:32 }}/>
      </div>

      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'0 28px 40px' }}>

        <div className="card" style={{ width:'100%', padding:'32px 24px', textAlign:'center', marginBottom:20 }}>
          <div style={{ width:60, height:60, background:'rgba(230,84,107,.10)', borderRadius:20, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px' }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--c1)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
            </svg>
          </div>
          <h2 style={{ fontSize:22, fontWeight:500, color:'var(--text)', lineHeight:1.4, marginBottom:12 }}>
            Você não está sozinho
          </h2>
          <p style={{ fontSize:15, color:'var(--text-muted)', lineHeight:1.7 }}>
            Pessoas treinadas estão disponíveis agora para ouvir você.
          </p>
        </div>

        <div style={{ width:'100%', display:'flex', flexDirection:'column', gap:12, marginBottom:20 }}>
          <a href="tel:188" className="btn-emergency filled" aria-label="Ligar para o CVV número 188">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.5 19.79 19.79 0 01.4 1.82 2 2 0 012 .82h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
            </svg>
            Ligar pro CVV — 188
          </a>
          <a href="tel:192" className="btn-emergency outline" aria-label="Ligar para o SAMU número 192">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.5 19.79 19.79 0 01.4 1.82 2 2 0 012 .82h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
            </svg>
            Ligar pro SAMU — 192
          </a>
        </div>

        <button onClick={onBack} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-muted)', fontFamily:'var(--font)', fontSize:13, display:'flex', alignItems:'center', gap:4 }}>
          Voltar para o AURA
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>

      <p style={{ textAlign:'center', fontSize:12, color:'var(--text-dim)', padding:'0 28px 32px' }}>
        Você pode voltar aqui a qualquer momento.
      </p>
    </div>
  );
}