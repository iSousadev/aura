export default function BottomNav({ active, onHome, onTalk, onSupport }) {
  return (
    <div className="bottom-nav">
      <button className={`nav-btn ${active==='home' ? 'active' : ''}`} onClick={onHome}>
        <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        <span>Início</span>
      </button>
      <button className={`nav-btn ${active==='talk' ? 'active' : ''}`} onClick={onTalk}>
        <svg viewBox="0 0 24 24"><path d="M12 2a3 3 0 013 3v6a3 3 0 01-6 0V5a3 3 0 013-3z"/><path d="M19 10a7 7 0 01-14 0"/><line x1="12" y1="19" x2="12" y2="23"/></svg>
        <span>Conversar</span>
      </button>
      <button className={`nav-btn ${active==='support' ? 'active' : ''}`} onClick={onSupport}>
        <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
        <span>Apoio</span>
      </button>
    </div>
  );
}