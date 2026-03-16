import { useEffect, useRef } from 'react';
import { RadialBars } from '../canvas/RadialBars';

export default function ListeningScreen({ active, transcript, connectionState, onEnd, onEmergency, radialBarsRef }) {
  const canvasRef = useRef(null);
  const rendererRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const renderer = new RadialBars(canvasRef.current);
    rendererRef.current = renderer;
    // expõe o renderer pra App.jsx poder conectar o stream de áudio
    if (radialBarsRef) radialBarsRef.current = renderer;
    return () => renderer.destroy();
  }, []);

  const stateLabel = {
    connecting: 'conectando...',
    connected:  'ouvindo',
    error:      'erro de conexão',
  }[connectionState] ?? 'ouvindo';

  return (
    <div className={`screen ${active ? 'active' : ''}`}>
      <div className="bg-glow"/>

      {/* emergency chips */}
      <div className="emergency-chips">
        <div className="chip" onClick={onEmergency}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.5 19.79 19.79 0 01.4 1.82 2 2 0 012 .82h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
          </svg>
          188
        </div>
        <div className="chip" onClick={onEmergency}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.5 19.79 19.79 0 01.4 1.82 2 2 0 012 .82h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
          </svg>
          192
        </div>
      </div>

      {/* top bar */}
      <div className="top-bar" style={{ justifyContent:'center', position:'relative' }}>
        <button className="icon-btn" style={{ position:'absolute', left:16 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
        <span style={{ fontSize:15, fontWeight:600, color:'var(--text-muted)', letterSpacing:'.06em' }}>Aura</span>
        <button className="icon-btn" style={{ position:'absolute', right:16 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14"/>
          </svg>
        </button>
      </div>

      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'0 28px 88px', gap:28 }}>

        {/* radial bars */}
        <div className="viz-wrap">
          <canvas ref={canvasRef} width={520} height={520}/>
        </div>

        {/* transcript */}
        <div className="transcript-card" style={{ width:'100%' }}>
          <div className="label" style={{ marginBottom:10 }}>{stateLabel}</div>
          <p style={{ fontSize:15, fontStyle:'italic', color:'var(--text)', lineHeight:1.65 }}>
            {transcript || 'Ouvindo você... pode falar quando quiser.'}
          </p>
        </div>

        <button className="btn-ghost" onClick={onEnd}>Encerrar</button>
      </div>
    </div>
  );
}