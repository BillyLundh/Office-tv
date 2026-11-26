import { WeatherPanel } from '../components/WeatherPanel';
export function Dashboard({ date }: { date: Date }) {
 return <main className="dashboard-page">
  <div className="page-heading"><div><div className="overline">MALMÖ OFFICE <span className="tiny-line"/> {date.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'}).toUpperCase()}</div><h1>Today at <em>Qualipro.</em></h1><p className="lead">A clear view of what’s happening around the office.</p></div><div className="day-card"><span>LOCAL TIME</span><strong>{date.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}</strong><small>Malmö · Sweden</small></div></div>
  <div className="dashboard-grid"><WeatherPanel />
   <div className="dashboard-aside"><article className="dashboard-feature scene-three"><div className="feature-shade"/><div className="dashboard-feature-copy"><div className="overline">PEOPLE & CULTURE · MALMÖ</div><h2>The best work<br/>happens <em>together.</em></h2><p>Shared spaces make room for shared ideas.</p><span>QUALIPRO · MALMÖ</span></div></article><section className="announcement panel glass-panel"><div className="panel-title"><span>OFFICE CALENDAR</span><span className="announce-icon">▦</span></div><h3>Keep everyone in the loop.</h3><p>Open the shared calendar for upcoming office events. Events are managed in Google Calendar.</p></section></div>
  </div><div className="dash-footer"><span><i className="live-dot"/> OFFICE INFORMATION DISPLAY</span><span>QUALIPRO · MALMÖ <b>✦</b></span></div>
 </main>;
}
