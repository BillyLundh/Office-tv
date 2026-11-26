import { useEffect, useRef, useState } from 'react';
import { MEDIA_ITEMS, SLIDESHOW_DEFAULT_SECONDS } from '../config/media';
const media = MEDIA_ITEMS.slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0)).map((item) => ({ ...item, src: `/media/${item.type === 'image' ? 'images' : 'videos'}/${item.filename}` }));
export function Gallery({ index, setIndex, full, onToggleFull }: { index: number; setIndex: (i:number)=>void; full: boolean; onToggleFull:()=>void }) {
  const [playing, setPlaying] = useState(false); const video = useRef<HTMLVideoElement>(null); const item = media[index];
  const [mediaFailed, setMediaFailed] = useState(false);
  useEffect(() => setMediaFailed(false), [index]);
  useEffect(() => { if (!playing || !item || item.type === 'video') return; const timer = window.setTimeout(() => setIndex((index + 1) % media.length), (item.duration ?? SLIDESHOW_DEFAULT_SECONDS) * 1000); return () => window.clearTimeout(timer); }, [playing, index, item, setIndex]);
  useEffect(() => { if (item?.type === 'video' && playing) void video.current?.play().catch(() => setPlaying(false)); else video.current?.pause(); }, [item, playing]);
  const advance = (delta: number) => setIndex((index + delta + media.length) % media.length);
  return <main className={'gallery-page '+(full?'is-fullscreen':'')}>
    <div className="gallery-head"><div><div className="overline">THE QUALIPRO JOURNAL <span className="tiny-line"/> MALMÖ</div><h1>Life, <em>together.</em></h1></div><span className="gallery-counter">{media.length ? String(index+1).padStart(2,'0') : '00'} <i>/ {String(media.length).padStart(2,'0')}</i></span></div>
    <div className="gallery-feature media-stage glass-panel">{item ? <>{!mediaFailed && (item.type === 'image' ? <img className="media-content" src={item.src} alt={item.title ?? item.filename} onError={()=>setMediaFailed(true)} /> : <video ref={video} className="media-content" src={item.src} controls playsInline onEnded={() => advance(1)} onError={()=>setMediaFailed(true)} />)}{mediaFailed && <div className="media-empty"><span>!</span><h2>Media file unavailable</h2><p>{item.filename}</p><small>Check the filename and folder listed in <code>src/config/media.ts</code>.</small></div>}<div className="media-shade"/><div className="image-caption"><span>{item.type.toUpperCase()} · {item.filename}</span><h2>{item.title ?? item.filename}</h2></div><div className="gallery-arrows"><button aria-label="Previous media" onClick={()=>advance(-1)}>‹</button><button aria-label="Next media" onClick={()=>advance(1)}>›</button></div></> : <div className="media-empty"><span>◫</span><h2>Your office gallery starts here</h2><p>Add image or video files under <code>public/media/</code>, then list them in <code>src/config/media.ts</code>.</p></div>}</div>
    <div className="gallery-toolbar"><button className="tool-button gallery-slideshow" disabled={!item} onClick={()=>setPlaying((v)=>!v)}>{playing?'Ⅱ  PAUSE':'▶  SLIDESHOW'}</button><button className="tool-button" disabled={!item} onClick={onToggleFull}>{full?'EXIT FULL SCREEN':'FULL SCREEN'}</button><span>← / → PREVIOUS & NEXT · OK FULL SCREEN · PLAY PAUSE</span></div>
  </main>;
}
