export type WeatherPoint = { time: string; temp: number; wind: number; direction: number; precipitation: number; probability: number; symbol: number };
export type WeatherSnapshot = { points: WeatherPoint[]; fetchedAt: number };
const URL = 'https://opendata-download-metfcst.smhi.se/api/category/snow1g/version/1/geotype/point/lon/13.0038/lat/55.6050/data.json';
const CACHE_KEY = 'qualipro-smhi-weather-v1';
let request: Promise<WeatherSnapshot> | null = null;

function params(data: Record<string, number | string>, name: string, fallback = 0) { const v = data[name]; return typeof v === 'number' ? v : fallback; }
function symbolNumber(value: number | string | undefined): number {
  if (typeof value === 'number') return value;
  const symbol = String(value ?? '').toLowerCase().replace(/[_-]/g, '');
  if (symbol.includes('thunder')) return 11;
  if (symbol.includes('sleet')) return symbol.includes('lightrain') ? 12 : 13;
  if (symbol.includes('snow') || symbol.includes('sleet')) return 15;
  if (symbol.includes('rain')) return symbol.includes('heavy') ? 20 : symbol.includes('light') ? 18 : 19;
  if (symbol.includes('fog')) return 7;
  if (symbol.includes('overcast')) return 6;
  if (symbol.includes('partlycloudy')) return 4;
  if (symbol.includes('cloudy')) return 5;
  if (symbol.includes('fair')) return 2;
  if (symbol.includes('clearsky')) return 1;
  return 0;
}
export function getWeather(): Promise<WeatherSnapshot> {
  if (request) return request;
  request = (async () => {
    const response = await fetch(URL, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`SMHI returned ${response.status}`);
    const json = await response.json() as { timeSeries: Array<{ time: string; data: Record<string, number | string> }> };
    const snapshot = { fetchedAt: Date.now(), points: json.timeSeries.map(({ time, data }) => ({
      time, temp: params(data, 'air_temperature'), wind: params(data, 'wind_speed'), direction: params(data, 'wind_from_direction'),
      precipitation: params(data, 'precipitation_amount_mean', params(data, 'precipitation_amount')), probability: params(data, 'probability_of_precipitation'), symbol: symbolNumber(data.symbol_code),
    })) };
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(snapshot)); } catch { /* cache is optional */ }
    return snapshot;
  })().finally(() => { request = null; });
  return request;
}
export function cachedWeather(): WeatherSnapshot | null {
  try {
    const value = localStorage.getItem(CACHE_KEY);
    if (!value) return null;
    const snapshot = JSON.parse(value) as WeatherSnapshot;
    return Date.now() - snapshot.fetchedAt < 24 * 60 * 60 * 1000 ? snapshot : null;
  } catch { return null; }
}
export function weatherLabel(code: number): string {
  const labels: Record<number, string> = { 1:'Clear sky',2:'Nearly clear',3:'Variable cloudiness',4:'Halfclear sky',5:'Cloudy sky',6:'Overcast',7:'Fog',8:'Light rain showers',9:'Moderate rain showers',10:'Heavy rain showers',11:'Thunderstorm',12:'Light sleet showers',13:'Moderate sleet showers',14:'Heavy sleet showers',15:'Light snow showers',16:'Moderate snow showers',17:'Heavy snow showers',18:'Light rain',19:'Moderate rain',20:'Heavy rain',21:'Thunder',22:'Light sleet',23:'Moderate sleet',24:'Heavy sleet',25:'Light snowfall',26:'Moderate snowfall',27:'Heavy snowfall' };
  return labels[code] ?? 'Weather forecast';
}
export function weatherGlyph(code: number): string {
  if (code === 7) return '〰'; if (code === 11 || code === 21) return 'ϟ';
  if (code >= 15 && code <= 17 || code >= 25) return '❄'; if (code >= 8 && code <= 14 || code >= 18 && code <= 24) return '☂';
  if (code <= 2) return '☀'; if (code === 3 || code === 4) return '⛅'; return '☁';
}
