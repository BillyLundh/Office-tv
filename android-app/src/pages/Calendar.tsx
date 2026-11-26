import { useEffect, useState } from 'react';
import { CALENDAR_EMBED_URL, CALENDAR_REFRESH_MINUTES } from '../config/calendar';

export function Calendar() {
  const [url, setUrl] = useState(() => {
    try { return localStorage.getItem('qualipro-calendar-url') || CALENDAR_EMBED_URL; }
    catch { return CALENDAR_EMBED_URL; }
  });
  const [draft, setDraft] = useState(url);
  const [editing, setEditing] = useState(!url);
  const [reload, setReload] = useState(0);
  const [loading, setLoading] = useState(Boolean(url));
  const [failed, setFailed] = useState(false);
  const [invalid, setInvalid] = useState(false);

  useEffect(() => {
    if (!url) return;
    const id = window.setInterval(() => {
      setLoading(true); setFailed(false); setReload((n) => n + 1);
    }, CALENDAR_REFRESH_MINUTES * 60_000);
    return () => window.clearInterval(id);
  }, [url]);

  const saveUrl = () => {
    const trimmed = draft.trim();
    if (trimmed && !/^https:\/\/calendar\.google\.com\/calendar\/embed\?/.test(trimmed)) { setInvalid(true); return; }
    try {
      if (trimmed) localStorage.setItem('qualipro-calendar-url', trimmed);
      else localStorage.removeItem('qualipro-calendar-url');
    } catch { /* the URL remains set for this session */ }
    setUrl(trimmed); setLoading(Boolean(trimmed)); setFailed(false); setInvalid(false); setReload((n) => n + 1); setEditing(false);
  };

  return <main className="calendar-page">
    <div className="calendar-heading">
      <div><div className="overline">MALMÖ OFFICE <span className="tiny-line"/> SHARED SCHEDULE</div><h1>What's <em>ahead.</em></h1><p>Office calendar · Malmö, Sweden</p></div>
      <button className="refresh-button" onClick={() => { setLoading(true); setFailed(false); setReload((n) => n + 1); }}>↻ &nbsp; REFRESH</button>
    </div>
    <section className="calendar-frame glass-panel">
      {!url || editing ? <div className="calendar-empty">
        <span className="calendar-mark">▦</span>
        <h2>{url ? 'Calendar display settings' : 'Calendar ready to connect'}</h2>
        <p>Paste the embed URL from Google Calendar. Use a dedicated calendar for this display.</p>
        <div className="calendar-url-form">
          <input aria-label="Google Calendar embed URL" value={draft} onChange={(event) => { setDraft(event.target.value); setInvalid(false); }} placeholder="https://calendar.google.com/calendar/embed?..." />
          <button className="refresh-button" onClick={saveUrl}>SAVE CALENDAR</button>
          {url && <button className="tool-button" onClick={() => setEditing(false)}>CANCEL</button>}
        </div>
        {invalid && <p className="calendar-validation" role="alert">Enter the Google Calendar embed URL from the embed code.</p>}
        <small>Google embedding may require making the dedicated calendar public. Do not use a personal calendar.</small>
      </div> : <>
        {loading && <div className="calendar-state">Loading calendar…</div>}
        {failed && <div className="calendar-state"><strong>Calendar unavailable</strong><span>Check the internet connection, then refresh.</span></div>}
        <iframe key={reload} title="QualiPro office Google Calendar" src={url} onLoad={() => { setLoading(false); setFailed(false); }} onError={() => { setLoading(false); setFailed(true); }} allow="fullscreen" referrerPolicy="no-referrer-when-downgrade" />
      </>}
      {url && !editing && <button className="calendar-settings" aria-label="Change calendar URL" onClick={() => { setDraft(url); setEditing(true); }}>⚙ CALENDAR SETTINGS</button>}
    </section>
  </main>;
}
