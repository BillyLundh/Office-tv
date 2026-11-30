import { WeatherPanel } from '../components/WeatherPanel';
import type { RoomCalendar } from '../services/roomCalendars';

export type OfficeEvent = { title: string; date: Date; start: string; end: string; place: string; color: string };
export function makeOfficeEvents(now = new Date()): OfficeEvent[] {
  const at = (offset: number, hour: number, minute = 0) => { const d = new Date(now); d.setDate(d.getDate() + offset); d.setHours(hour, minute, 0, 0); return d; };
  return [
    { title: 'Product & design stand-up', date: at(0, 9), start: '09:00', end: '09:30', place: 'Studio 02', color: 'mint' },
    { title: 'Malmö office update', date: at(0, 11), start: '11:00', end: '11:45', place: 'Boardroom', color: 'blue' },
    { title: 'Lunch & learn · Better together', date: at(1, 12), start: '12:00', end: '13:00', place: 'Kitchen', color: 'peach' },
    { title: 'Customer story: Fjord Labs', date: at(2, 14), start: '14:00', end: '15:00', place: 'Meeting room 1', color: 'violet' },
    { title: 'Friday fika', date: at(4, 15, 30), start: '15:30', end: '16:00', place: 'Kitchen', color: 'mint' },
  ];
}

export function Dashboard({ date, rooms, onOpenCalendar, onOpenRooms, onOpenRoom }: { date: Date; rooms: RoomCalendar[]; onOpenCalendar: () => void; onOpenRooms: () => void; onOpenRoom: (id: string) => void }) {
 const events = makeOfficeEvents(date).filter((event) => event.date.toDateString() === date.toDateString());
 return <main className="dashboard-page">
  <div className="dashboard-welcome"><div><div className="overline">MALMÖ OFFICE <span className="tiny-line"/> {date.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'}).toUpperCase()}</div><h1>Your office, <em>today.</em></h1><p>Good things happen when we’re in sync.</p></div><div className="dash-clock"><span>LOCAL TIME</span><strong>{date.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}</strong><small>Malmö · Sweden</small></div></div>
  <div className="dashboard-new-grid"><div className="dashboard-left"><WeatherPanel compact /><section className="today-events glass-panel"><div className="panel-title"><span>ON THE RADAR · TODAY</span><button className="text-action" onClick={onOpenCalendar}>OPEN CALENDAR <b>↗</b></button></div>{events.map((event) => <div className="today-event" key={event.title}><span className="event-pill"/><time>{event.start}</time><div><strong>{event.title}</strong><small>{event.place} · until {event.end}</small></div></div>)}<div className="dashboard-rooms-head"><span>ROOM CALENDARS</span><button onClick={onOpenRooms}>ALL ROOMS ↗</button></div><div className="dashboard-rooms">{rooms.map((room) => <button key={room.id} onClick={() => onOpenRoom(room.id)}><span>{room.name}</span><small>{room.embedUrl ? 'VIEW SCHEDULE' : 'SET UP CALENDAR'}</small></button>)}</div><button className="calendar-preview-link" onClick={onOpenCalendar}>See the week <span>→</span></button></section></div>
   <article className="dashboard-feature scene-three"><div className="feature-shade"/><div className="dashboard-feature-copy"><div className="overline">PEOPLE & CULTURE · MALMÖ</div><h2>Make room<br/>for <em>good ideas.</em></h2><p>A little space to connect can change the whole day.</p><span>QUALIPRO · MALMÖ</span></div><span className="feature-sticker">✳ &nbsp; MADE FOR GOOD WORK</span></article>
  </div><div className="dash-footer"><span><i className="live-dot"/> OFFICE INFORMATION DISPLAY</span><span>QUALIPRO · MALMÖ <b>✦</b></span></div>
 </main>;
}
