import { SectionIcon } from '../components/SectionIcon';
import { sections } from '../utils/data';
import { WeatherPanel } from '../components/WeatherPanel';
type Page = 'dashboard' | 'gallery' | 'demo' | 'whiteboard';
export function Home({ now, selected, onSelect, onOpen }: { now: Date; selected: number; onSelect: (index: number) => void; onOpen: (page: Page) => void }) {
 const hour=now.getHours(); const greeting=hour<12?'Good morning,':hour<18?'Good afternoon,':'Good evening,';
 return <main className="home">
  <section className="home-stage">
   <div className="home-left">
    <div className="home-intro"><div className="overline">{now.toLocaleDateString('en-GB',{weekday:'long',month:'long',day:'numeric'}).toUpperCase()} <span className="tiny-line"/> MALMÖ</div><h1>{greeting}<br/><em>Malmö.</em></h1><p>Your day, thoughtfully brought together.</p></div>
    <WeatherPanel />
   </div>
   <article className="home-feature scene-one"><div className="feature-shade"/><div className="feature-top"><span className="feature-kicker"><i/> QUALIPRO PEOPLE</span><span className="feature-index">01 / 04</span></div><div className="feature-story"><div className="overline">MALMÖ OFFICE</div><h2>Good things<br/>happen <em>together.</em></h2><p>A bright space for ideas, collaboration, and good work.</p><button className="story-link" onClick={()=>onOpen('gallery')}>EXPLORE THE GALLERY <b>↗</b></button></div></article>
  </section>
  <section className="home-navigation" aria-label="Main sections">{sections.map((section,index)=><button key={section.id} className={'home-tile '+section.className+' '+(selected===index?'selected':'')} onFocus={()=>onSelect(index)} onMouseEnter={()=>onSelect(index)} onClick={()=>onOpen(section.id as Page)}><span className="tile-art"/><span className="tile-number">0{index+1}</span><span className="tile-content"><span className="tile-icon"><SectionIcon name={section.icon}/></span><span><strong>{section.name}</strong><small>{section.description}</small></span></span><span className="tile-arrow">↗</span></button>)}</section>
  <div className="home-bottom"><span><i className="live-dot"/> MALMÖ OFFICE · OFFICE INFORMATION</span><span>NAVIGATE <kbd>←</kbd> <kbd>→</kbd> &nbsp; SELECT <kbd>OK</kbd></span></div>
 </main>;
}
