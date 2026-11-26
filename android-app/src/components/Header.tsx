type Theme='light'|'dark';
export function Header({ subtitle, now, theme, onToggleTheme }: { subtitle?: string; now: Date; theme: Theme; onToggleTheme: () => void }) {
  return <header className="topbar">
    <div className="brand" aria-label="QualiPro Office">
      <img className="brand-logo" src={theme==='light'?'/brand/logo-text-black.svg':'/brand/logo-text-white.svg'} alt="QualiPro" onError={(event) => { event.currentTarget.hidden = true; const fallback = event.currentTarget.nextElementSibling as HTMLElement | null; if (fallback) fallback.hidden = false; }} />
      <span className="brand-wordmark" hidden>QualiPro</span>
      <span className="brand-divider" aria-hidden="true"/><span className="brand-office">OFFICE</span>
    </div>
    <div className="top-context">{subtitle || 'MALMÖ · SWEDEN'}</div>
    <div className="top-right"><span className="status"><i className="local-content-dot"/> LOCAL CONTENT</span><span className="top-divider"/><span className="clock" aria-label="Device local time">{now.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}</span><button className="theme-toggle" onClick={onToggleTheme} aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' theme'} title={'Switch to '+(theme==='dark'?'light':'dark')+' theme'}><span aria-hidden="true">{theme==='dark'?'☼':'◐'}</span><small>{theme==='dark'?'LIGHT':'DARK'}</small></button></div>
  </header>;
}
