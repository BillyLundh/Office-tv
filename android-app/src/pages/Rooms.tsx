import { useEffect, useState } from 'react';
import { isGoogleCalendarEmbedUrl, type RoomCalendar } from '../services/roomCalendars';

type Props = {
  rooms: RoomCalendar[];
  selectedRoomId: string | null;
  onSave: (rooms: RoomCalendar[]) => void;
  onOpenRoom: (id: string) => void;
  onBackOverview: () => void;
};

export function Rooms({ rooms, selectedRoomId, onSave, onOpenRoom, onBackOverview }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [reload, setReload] = useState(0);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  const openEditor = (room: RoomCalendar) => {
    setEditingId(room.id);
    setName(room.name);
    setUrl(room.embedUrl);
    setInvalid(false);
  };
  const saveEditor = () => {
    if (!isGoogleCalendarEmbedUrl(url.trim()) || !name.trim()) { setInvalid(true); return; }
    const next = rooms.map((room) => room.id === editingId ? { ...room, name: name.trim(), embedUrl: url.trim() } : room);
    onSave(next);
    setEditingId(null);
    setInvalid(false);
    setFailed(false);
    setLoading(Boolean(url.trim()));
    setReload((value) => value + 1);
  };

  useEffect(() => {
    setFailed(false);
    setLoading(Boolean(selectedRoomId && rooms.find((room) => room.id === selectedRoomId)?.embedUrl));
  }, [selectedRoomId, rooms]);

  const room = rooms.find((item) => item.id === selectedRoomId);
  const editingRoom = rooms.find((item) => item.id === editingId);

  return <main className="rooms-page">
    <div className="rooms-heading"><div><div className="overline">MALMÖ OFFICE <span className="tiny-line"/> MEETING SPACES</div><h1>{room ? <>{room.name}<em> schedule.</em></> : <>Rooms for <em>good work.</em></>}</h1><p>{room ? 'Shared room calendar' : 'Room calendars are displayed from their shared Google Calendar embeds.'}</p></div>
      {room?.embedUrl ? <button className="refresh-button" onClick={() => { setLoading(true); setFailed(false); setReload((value) => value + 1); }}>↻ &nbsp; REFRESH</button> : !room && <span className="rooms-count">04 <small>ROOMS</small></span>}
    </div>

    {room ? <section className="room-detail glass-panel">
      <div className="room-detail-bar"><button className="room-back-button" onClick={onBackOverview}>‹ &nbsp; ALL ROOMS</button><span>{room.embedUrl ? 'SHARED CALENDAR' : 'CALENDAR NOT CONFIGURED'}</span><button className="room-config-button" onClick={() => openEditor(room)}>⚙ CONFIGURE</button></div>
      {room.embedUrl ? <div className="room-calendar-frame">
        {loading && <div className="room-calendar-state">Loading {room.name} calendar…</div>}
        {failed && <div className="room-calendar-state"><strong>Calendar unavailable</strong><span>Check the embed URL and connection, then refresh.</span></div>}
        <iframe key={reload} title={`${room.name} calendar`} src={room.embedUrl} onLoad={() => { setLoading(false); setFailed(false); }} onError={() => { setLoading(false); setFailed(true); }} allow="fullscreen" referrerPolicy="no-referrer-when-downgrade" />
      </div> : <div className="room-empty"><span className="room-empty-icon">▦</span><h2>No calendar connected yet</h2><p>Paste the shared Google Calendar embed URL for {room.name} to show its schedule.</p><button className="refresh-button" onClick={() => openEditor(room)}>CONFIGURE CALENDAR</button></div>}
    </section> : <section className="room-overview" aria-label="Meeting rooms">
      {rooms.map((item, index) => <article className="room-card glass-panel" key={item.id}>
        <div className="room-card-top"><span className="room-number">0{index + 1}</span><span className={item.embedUrl ? 'room-configured' : 'room-unconfigured'}><i />{item.embedUrl ? 'CALENDAR CONFIGURED' : 'NOT CONFIGURED'}</span></div>
        <h2>{item.name}</h2>
        <p>{item.embedUrl ? 'View the shared room schedule.' : 'Add a Google Calendar embed URL to display the schedule.'}</p>
        {item.embedUrl ? <div className="room-overview-preview"><iframe loading="lazy" title={`${item.name} calendar preview`} src={item.embedUrl} tabIndex={-1} /></div> : <div className="room-overview-empty">NO ROOM CALENDAR CONFIGURED</div>}
        <div className="room-card-actions"><button className="room-open-button" onClick={() => onOpenRoom(item.id)}>{item.embedUrl ? 'OPEN CALENDAR' : 'OPEN ROOM'} <b>↗</b></button><button className="room-config-button" onClick={() => openEditor(item)}>{item.embedUrl ? 'EDIT' : 'CONFIGURE'}</button></div>
      </article>)}
    </section>}

    {editingRoom && <div className="room-editor-backdrop"><section className="room-editor glass-panel" role="dialog" aria-modal="true" aria-labelledby="room-editor-title">
      <div className="overline">ROOM SETTINGS</div><h2 id="room-editor-title">Configure this calendar</h2><p>Name the room and paste its Google Calendar embed URL.</p>
      <label>DISPLAY NAME<input autoComplete="off" value={name} onChange={(event) => { setName(event.target.value); setInvalid(false); }} placeholder="e.g. Big Room" /></label>
      <label>GOOGLE CALENDAR EMBED URL<input autoComplete="off" value={url} onChange={(event) => { setUrl(event.target.value); setInvalid(false); }} placeholder="https://calendar.google.com/calendar/embed?..." /></label>
      {invalid && <p className="room-validation" role="alert">Enter a room name and a valid Google Calendar embed URL.</p>}
      <div className="room-editor-actions"><button className="room-config-button" onClick={() => setEditingId(null)}>CANCEL</button><button className="refresh-button" onClick={saveEditor}>SAVE ROOM</button></div>
    </section></div>}
  </main>;
}
