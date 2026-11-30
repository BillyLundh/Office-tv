import { useWeather } from '../hooks/useWeather';
import { weatherGlyph, weatherLabel } from '../services/weather';
export function WeatherPanel({ compact = false }: { compact?: boolean }) {
  const { weather, loading, offline, refresh } = useWeather();
  const points = weather?.points ?? []; const now = Date.now(); const current = points.find((p) => new Date(p.time).getTime() >= now - 60 * 60_000) ?? points[0];
  const day = points.filter((p) => new Date(p.time).toLocaleDateString('sv-SE', { timeZone: 'Europe/Stockholm' }) === new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Stockholm' }));
  const high = day.length ? Math.max(...day.map((p) => p.temp)) : null; const low = day.length ? Math.min(...day.map((p) => p.temp)) : null;
  const direction = current ? ['N','NÖ','Ö','SÖ','S','SV','V','NV'][Math.round(current.direction / 45) % 8] : '';
  return <section className={'weather-panel glass-panel '+(compact?'weather-compact':'')} aria-live="polite">
    <div className="weather-panel-head"><span>WEATHER · MALMÖ</span><button aria-label="Refresh weather" onClick={()=>void refresh()}>↻</button></div>
    {current ? <><div className="weather-current"><span className="weather-symbol">{weatherGlyph(current.symbol)}</span><strong>{Math.round(current.temp)}°</strong><span>{weatherLabel(current.symbol)}</span></div><div className="weather-details"><span>WIND {current.wind.toFixed(1)} m/s {direction}</span><span>RAIN {current.precipitation.toFixed(1)} mm{current.probability > 0 ? ` · ${Math.round(current.probability)}%` : ''}</span>{high !== null && <span>TODAY {Math.round(high)}° / {Math.round(low!)}°</span>}</div></> : <p className="weather-status">{loading?'Loading today’s weather…':offline?'Weather unavailable · check internet':'Weather not available'}{offline&&weather&&' · showing saved data'}</p>}
    <small className="weather-credit">Weather forecast: SMHI Open Data</small>
  </section>;
}
