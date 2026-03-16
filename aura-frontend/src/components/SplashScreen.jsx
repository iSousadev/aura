export default function SplashScreen({ onEnter, onLearnMore }) {
  return (
    <div className="screen active" id="screen-splash">

      {/* mesh background */}
      <div style={{ position:'absolute', inset:0, overflow:'hidden', pointerEvents:'none' }}>
        <div style={{ position:'absolute', width:320, height:320, top:-80, left:-80, background:'radial-gradient(circle,rgba(230,84,107,.18) 0%,transparent 65%)', filter:'blur(40px)' }}/>
        <div style={{ position:'absolute', width:280, height:280, bottom:-60, right:-60, background:'radial-gradient(circle,rgba(138,203,181,.15) 0%,transparent 65%)', filter:'blur(36px)' }}/>
        <div style={{ position:'absolute', width:260, height:260, top:'38%', left:'50%', transform:'translate(-50%,-50%)', background:'radial-gradient(circle,rgba(255,231,146,.07) 0%,transparent 70%)', filter:'blur(24px)' }}/>
        <svg width="390" height="100%" style={{ position:'absolute', inset:0, opacity:.04 }}>
          <defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/></pattern></defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>
      </div>

      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'48px 28px 20px', position:'relative' }}>

        {/* wordmark */}
        <div style={{ textAlign:'center', marginBottom:44 }}>
          <p style={{ fontSize:11, fontWeight:600, letterSpacing:'.28em', textTransform:'uppercase', color:'var(--text-dim)', marginBottom:16 }}>
            presença · escuta · cuidado
          </p>
          <div style={{ position:'relative', display:'inline-block' }}>
            <div style={{ position:'absolute', inset:-16, background:'radial-gradient(ellipse,rgba(230,84,107,.12) 0%,transparent 70%)', filter:'blur(12px)', pointerEvents:'none' }}/>
            <h1 style={{ fontSize:72, fontWeight:700, letterSpacing:'.14em', lineHeight:1, position:'relative', background:'linear-gradient(135deg,var(--c1) 0%,var(--c2) 30%,var(--c3) 58%,var(--c5) 100%)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
              AURA
            </h1>
          </div>
          <p style={{ fontSize:15, color:'var(--text-muted)', marginTop:14, letterSpacing:'.06em', fontWeight:300 }}>
            um espaço só seu
          </p>
        </div>

        {/* disclaimer card */}
        <div
          style={{ width:'100%', marginBottom:24, background:'rgba(23,21,31,.7)', backdropFilter:'blur(16px)', border:'1px solid rgba(255,255,255,.07)', borderRadius:20, overflow:'hidden', transition:'transform .25s cubic-bezier(.34,1.56,.64,1), border-color .25s ease, box-shadow .25s ease' }}
          onMouseEnter={e => { e.currentTarget.style.transform='translateY(-3px) scale(1.01)'; e.currentTarget.style.borderColor='rgba(255,255,255,.14)'; e.currentTarget.style.boxShadow='0 12px 32px rgba(0,0,0,.35)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.borderColor='rgba(255,255,255,.07)'; e.currentTarget.style.boxShadow=''; }}
        >
          <div style={{ height:3, background:'linear-gradient(90deg,var(--c1),var(--c3),var(--c5))' }}/>
          <div style={{ padding:'18px 20px' }}>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
              <div style={{ width:28, height:28, minWidth:28, background:'linear-gradient(135deg,rgba(230,84,107,.2),rgba(138,203,181,.2))', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--c3)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
              </div>
              <h3 style={{ fontSize:14, fontWeight:600, color:'var(--text)', letterSpacing:'.02em' }}>Antes de começar</h3>
            </div>
            <p style={{ fontSize:13, color:'var(--text-muted)', lineHeight:1.7 }}>
              O AURA oferece escuta e apoio emocional.{' '}
              <strong style={{ color:'var(--text)', fontWeight:500 }}>Não substitui</strong>{' '}
              acompanhamento psicológico ou médico profissional.
            </p>
          </div>
        </div>

        {/* buttons */}
        <div style={{ width:'100%', display:'flex', flexDirection:'column', gap:10 }}>
          <button className="btn-primary" onClick={onEnter}>Entrar</button>
          <button className="btn-secondary" onClick={onLearnMore}>Saiba mais</button>
        </div>
      </div>

      {/* emergency pill */}
      <div style={{ padding:'14px 28px 32px', textAlign:'center' }}>
        <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(230,84,107,.08)', border:'1px solid rgba(230,84,107,.2)', borderRadius:50, padding:'7px 16px' }}>
          <div style={{ width:6, height:6, borderRadius:'50%', background:'var(--c1)', animation:'pulse-dot 2s ease-in-out infinite' }}/>
          <p style={{ fontSize:12, color:'var(--c1)', fontWeight:600, letterSpacing:'.04em' }}>
            EM EMERGÊNCIA: CVV 188 · SAMU 192
          </p>
        </div>
      </div>
    </div>
  );
}