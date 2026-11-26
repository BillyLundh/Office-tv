import { useCallback, useEffect, useState } from 'react';
import { cachedWeather, getWeather, type WeatherSnapshot } from '../services/weather';
export function useWeather() {
  const [weather, setWeather] = useState<WeatherSnapshot | null>(cachedWeather);
  const [loading, setLoading] = useState(!weather);
  const [offline, setOffline] = useState(false);
  const refresh = useCallback(async () => {
    try { const fresh = await getWeather(); setWeather(fresh); setOffline(false); }
    catch { setOffline(true); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void refresh(); const timer = window.setInterval(() => void refresh(), 60 * 60 * 1000); return () => window.clearInterval(timer); }, [refresh]);
  return { weather, loading, offline, refresh };
}
