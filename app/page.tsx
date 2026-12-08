'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const tiles = [
  {title:'About me', description:'Profile & technical skills', image:'/assets/hyper.jpg', href:'/profile'},
  {title:'Projects', description:'Products & developer tools', image:'/assets/project-forge.webp', href:'/projects'},
  {title:'Experience', description:'Professional work history', image:'/assets/work-exp-2.jpg', href:'/work'},
  {title:'Résumé', description:'View or download PDF', image:null, href:'/resume'},
];

export default function Home() {
  const [selected, setSelected] = useState(0);
  const [clock, setClock] = useState('');
  useEffect(()=>{
    const update=()=>setClock(new Date().toLocaleTimeString([], {hour:'numeric', minute:'2-digit'}));
    update(); const timer=setInterval(update,15000); return ()=>clearInterval(timer);
  },[]);
  return <div className="menu-screen">
    <header className="menu-header">
      <Link href="/profile" className="menu-identity">
        <img src="/assets/pfp-2.jpg" alt="" width="40" height="40"/>
        <div><h1>Austyn Studdard</h1><p>Full Stack Software Developer</p></div>
      </Link>
      <time className="menu-clock">{clock}</time>
    </header>
    <section aria-label="Portfolio sections" className="menu-library">
      <div className="menu-section-label">PORTFOLIO LIBRARY</div>
      <div className="menu-tiles">
        {tiles.map((tile,i)=><Link key={tile.href} href={tile.href} data-menu-tile="" data-selected={selected===i} className="menu-tile" onFocus={()=>setSelected(i)} onPointerEnter={e=>{if(e.pointerType==='mouse')setSelected(i)}}>
          {tile.image?<img src={tile.image} alt="" width="180" height="180"/>:<div className="resume-cover" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8h22l10 10v38H16zM38 8v10h10M23 29h18M23 36h18M23 43h12"/></svg><span>PDF</span></div>}
          <div className="tile-copy"><h2>{tile.title}</h2><p>{tile.description}</p></div>
        </Link>)}
      </div>
    </section>
    <footer className="menu-footer">
      <div className="social-links">
        <a href="https://github.com/KingCosmic" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><img src="/assets/github-1.svg" alt=""/></a>
        <a href="https://www.linkedin.com/in/austynstuddard/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><img src="/assets/linkedin-1.svg" alt=""/></a>
        <a href="mailto:contact@austynstuddard.com" aria-label="Email"><img src="/assets/email-2.svg" alt=""/></a>
        <Link href="/offline" aria-label="Sleep mode"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 2v10M6 5a9 9 0 1 0 12 0"/></svg></Link>
      </div>
      <span className="menu-hint"><kbd>← →</kbd> Select <kbd>Enter</kbd> Open</span>
    </footer>
  </div>;
}
