import { useEffect, useRef } from 'react';
import { BlobRenderer } from '../canvas/BlobRenderer';
import BottomNav from './BottomNav';

export default function HomeIdle({ active, onStartTalk, onSupport }) {
  const canvasRef = useRef(null);
  const rendererRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    rendererRef.current = new BlobRenderer(canvasRef.current);
    return () => rendererRef.current?.destroy();
  }, []);

  return (
    <div className={`screen ${active ? 'active' : ''}`}>
      <div className="bg-glow"/>

      {/* top bar */}
      <div className="top-bar">
        <span className="logo">AURA</span>
        <button className="icon-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14"/>
          </svg>
        </button>
      </div>

      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'0 28px 88px' }}>

        {/* blob */}
        <div className="viz-wrap" onClick={onStartTalk} style={{ cursor:'pointer' }}>
          <canvas ref={canvasRef} width={520} height={520}/>
        </div>

        <p style={{ fontSize:12, color:'var(--text-dim)', letterSpacing:'.22em', textTransform:'uppercase', marginTop:4, marginBottom:36 }}>
          toque para começar
        </p>

        {/* check-in card */}
        <div className="card card-accent" style={{ width:'100%' }}>
          <div className="label" style={{ marginBottom:8 }}>Agora</div>
          <h2 style={{ fontSize:18, fontWeight:500, color:'var(--text)', lineHeight:1.45, marginBottom:12 }}>
            Como você está chegando aqui hoje?
          </h2>
          <div style={{ display:'flex', alignItems:'center', gap:6 }}>
            <span style={{ fontSize:12, color:'var(--text-muted)' }}>Check-in diário</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--text-dim)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        </div>
      </div>

      <BottomNav active="home" onHome={() => {}} onTalk={onStartTalk} onSupport={onSupport}/>
    </div>
  );
}