import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './pages/Dashboard';
import { Demo } from './pages/Demo';
import { Gallery } from './pages/Gallery';
import { Home } from './pages/Home';
import { Whiteboard } from './pages/Whiteboard';
import { Calendar } from './pages/Calendar';
import { useClock } from './hooks/useClock';
import { useRemote, type RemoteAction } from './hooks/useRemote';
import { sections } from './utils/data';
import { MEDIA_ITEMS } from './config/media';
import { loadRoomCalendars, saveRoomCalendars, type RoomCalendar } from './services/roomCalendars';
import { Rooms } from './pages/Rooms';
import './styles/app.css';

type Page = 'home' | 'dashboard' | 'calendar' | 'rooms' | 'gallery' | 'demo' | 'whiteboard';
type Theme = 'light' | 'dark';
const THEME_KEY = 'office-tv-theme';

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Storage may be disabled on managed displays.
  }
  return window.__OFFICE_TV_CONFIG__?.defaultTheme === 'light' ? 'light' : 'dark';
}

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [selected, setSelected] = useState(0);
  const [image, setImage] = useState(0);
  const [galleryFull, setGalleryFull] = useState(false);
  const [demoPlaying, setDemoPlaying] = useState(false);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [rooms, setRooms] = useState<RoomCalendar[]>(loadRoomCalendars);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const now = useClock();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((current) => {
    const next = current === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // The theme still applies for this session.
    }
    return next;
  });

  const back = useCallback(() => {
    if (page === 'rooms' && selectedRoomId) {
      setSelectedRoomId(null);
      return;
    }
    if (page === 'gallery' && galleryFull) {
      setGalleryFull(false);
      return;
    }
    if (page !== 'home') setPage('home');
  }, [page, galleryFull, selectedRoomId]);

  const updateRooms = (next: RoomCalendar[]) => {
    setRooms(next);
    try { saveRoomCalendars(next); } catch { /* Keep edits for this session if storage is unavailable. */ }
  };

  const onRemote = useCallback((action: RemoteAction) => {
    if (action === 'ok' && (document.activeElement as HTMLElement | null)?.classList.contains('theme-toggle')) {
      (document.activeElement as HTMLElement).click();
      return;
    }

    if (page === 'home') {
      if (action === 'left' || action === 'up') setSelected((value) => (value + sections.length - 1) % sections.length);
      if (action === 'right' || action === 'down') setSelected((value) => (value + 1) % sections.length);
      if (action === 'ok') setPage(sections[selected].id as Page);
      return;
    }

    if (action === 'back') {
      back();
      return;
    }

    if (page === 'calendar' || page === 'dashboard' || page === 'rooms') {
      const selector = page === 'calendar' ? '.calendar-page' : page === 'dashboard' ? '.dashboard-page' : '.rooms-page';
      const controls = Array.from(document.querySelectorAll<HTMLButtonElement>(`${selector} button:not(:disabled)`));
      if (action === 'ok') { (document.activeElement as HTMLElement | null)?.click(); return; }
      if (action === 'left' || action === 'up' || action === 'right' || action === 'down') {
        const current = controls.indexOf(document.activeElement as HTMLButtonElement);
        const delta = action === 'left' || action === 'up' ? -1 : 1;
        controls[(current + delta + controls.length) % controls.length]?.focus();
      }
      return;
    }

    if (page === 'gallery') {
      if (action === 'play') document.querySelector<HTMLButtonElement>('.gallery-slideshow')?.click();
      if (action === 'left' && MEDIA_ITEMS.length) setImage((value) => (value + MEDIA_ITEMS.length - 1) % MEDIA_ITEMS.length);
      if (action === 'right' && MEDIA_ITEMS.length) setImage((value) => (value + 1) % MEDIA_ITEMS.length);
      if (action === 'ok') setGalleryFull((value) => !value);
      return;
    }

    if (page === 'demo') {
      if (action === 'play' || action === 'ok') {
        document.querySelector<HTMLButtonElement>('.demo-play-button:not(:disabled)')?.click();
      }
      if (action === 'left') document.querySelector<HTMLButtonElement>('.demo-seek-back:not(:disabled)')?.click();
      if (action === 'right') document.querySelector<HTMLButtonElement>('.demo-seek-forward:not(:disabled)')?.click();
      return;
    }

    if (page === 'whiteboard') {
      const controls = Array.from(document.querySelectorAll<HTMLButtonElement>('.board-control'));
      if (action === 'ok') (document.activeElement as HTMLElement | null)?.click();
      if (action === 'left' || action === 'right' || action === 'up' || action === 'down') {
        const current = controls.indexOf(document.activeElement as HTMLButtonElement);
        const delta = action === 'left' || action === 'up' ? -1 : 1;
        controls[(current + delta + controls.length) % controls.length]?.focus();
      }
    }
  }, [back, page, selected]);

  useRemote(onRemote);

  const subtitle = page === 'home'
    ? 'MALMÖ · SWEDEN'
    : page === 'rooms' ? 'ROOM CALENDARS'
      : sections.find((section) => section.id === page)?.name.toUpperCase();

  return (
    <div className={`app-shell ${page === 'whiteboard' ? 'board-shell ' : ''}${galleryFull ? 'gallery-full' : ''}`}>
      <Header subtitle={subtitle} now={now} theme={theme} onToggleTheme={toggleTheme} />
      {page === 'home' ? <Home now={now} selected={selected} onSelect={setSelected} onOpen={setPage} />
        : page === 'dashboard' ? <Dashboard date={now} rooms={rooms} onOpenCalendar={() => setPage('calendar')} onOpenRooms={() => { setSelectedRoomId(null); setPage('rooms'); }} onOpenRoom={(id) => { setSelectedRoomId(id); setPage('rooms'); }} />
          : page === 'calendar' ? <Calendar />
          : page === 'rooms' ? <Rooms rooms={rooms} selectedRoomId={selectedRoomId} onSave={updateRooms} onOpenRoom={setSelectedRoomId} onBackOverview={() => setSelectedRoomId(null)} />
          : page === 'gallery' ? <Gallery index={image} setIndex={setImage} full={galleryFull} onToggleFull={() => setGalleryFull((value) => !value)} />
            : page === 'demo' ? <Demo playing={demoPlaying} toggle={() => setDemoPlaying((value) => !value)} />
              : <Whiteboard />}
      <button className="back-hint" onClick={back} aria-label="Back to home">
        <kbd>↶</kbd> BACK <span>RETURN TO HOME</span>
      </button>
    </div>
  );
}
