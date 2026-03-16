import BottomNav from './BottomNav';

const phoneIcon = (color) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.5 19.79 19.79 0 01.4 1.82 2 2 0 012 .82h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
);

const externalIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-dim)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ minWidth:16 }}>
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

export default function ResourcesScreen({ active, onHome, onTalk }) {
  return (
    <div className={`screen ${active ? 'active' : ''}`}>

      <div className="top-bar">
        <button className="icon-btn" onClick={onHome}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <span style={{ fontSize:16, fontWeight:500, color:'var(--text)' }}>Apoio e Recursos</span>
        <div style={{ width:32 }}/>
      </div>

      <div className="scroll-area" style={{ padding:'0 20px 88px' }}>

        <div className="section-label">Crise agora</div>

        <div className="resource-card sos">
          <div className="resource-icon sos">{phoneIcon('var(--c1)')}</div>
          <div className="resource-card-body">
            <h4>CVV (188)</h4>
            <p>Atendimento 24h para apoio emocional e prevenção do suicídio.</p>
          </div>
          <a href="tel:188" className="btn-call sos">Ligar</a>
        </div>

        <div className="resource-card sos">
          <div className="resource-icon sos">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--c1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <line x1="12" y1="8" x2="12" y2="16"/>
              <line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
          </div>
          <div className="resource-card-body">
            <h4>SAMU (192)</h4>
            <p>Serviço de Atendimento Móvel de Urgência em emergências graves.</p>
          </div>
          <a href="tel:192" className="btn-call sos">Ligar</a>
        </div>

        <div className="section-label">Saúde Mental</div>

        {[
          { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--c5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>, title:'Unidades CAPS', desc:'Encontre o Centro de Atenção Psicossocial mais próximo de você.' },
          { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--c5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>, title:'Chat do CVV', desc:'Atendimento via chat online para quem prefere escrever.' },
          { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--c5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>, title:'Mapa da Saúde Mental', desc:'Busque por atendimentos gratuitos ou voluntários no Brasil.' },
        ].map(({ icon, title, desc }) => (
          <div key={title} className="resource-card" style={{ alignItems:'flex-start' }}>
            <div className="resource-icon">{icon}</div>
            <div className="resource-card-body">
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
            {externalIcon}
          </div>
        ))}

        <button style={{ width:'100%', height:48, background:'transparent', border:'1.5px solid rgba(138,203,181,.4)', borderRadius:50, color:'var(--c5)', fontFamily:'var(--font)', fontSize:14, fontWeight:500, cursor:'pointer', marginTop:8, display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Ver mais recursos locais
        </button>
      </div>

      <BottomNav active="support" onHome={onHome} onTalk={onTalk} onSupport={() => {}}/>
    </div>
  );
}