'use client';
import {useState} from 'react';
import {projects} from '../data/projects';
const filters=['All','Applications','Developer tools','Game prototypes'];
export default function ProjectsPage(){
 const [filter,setFilter]=useState('All');
 const [expanded,setExpanded]=useState<string|null>(null);
 const shown=projects.filter(p=>filter==='All'||p.category===filter);
 return <div className="content-page portfolio-detail">
  <p className="eyebrow">PROJECT LIBRARY / {projects.length} ENTRIES</p><h1>Selected projects</h1>
  <p className="lede">Products, reusable tools and experiments in web and game development. Explore the engineering behind each project.</p>
  <div className="project-filters" aria-label="Project filters">{filters.map(f=><button type="button" key={f} aria-pressed={f===filter} onClick={()=>{setFilter(f);setExpanded(null)}}>{f}</button>)}</div>
  <div className="showcase-grid">{shown.map(p=><article key={p.id} className={'showcase-card '+(p.id==='bardsballad'?'flagship':'')}>
   <div className="showcase-head">{p.image?<img src={p.image} alt="" width="80" height="80"/>:<div aria-hidden="true" className="project-monogram">{p.mark}</div>}<div><p className="eyebrow">{p.status}</p><h2>{p.title}</h2><p>{p.summary}</p></div></div>
   <div className="tech-tags">{p.tech.map(t=><span key={t}>{t}</span>)}</div>
   <button className="detail-toggle" aria-expanded={expanded===p.id} aria-controls={'details-'+p.id} onClick={()=>setExpanded(expanded===p.id?null:p.id)}>{expanded===p.id?'Hide engineering details':'Engineering details'} <span aria-hidden="true">{expanded===p.id?'−':'+'}</span></button>
   {expanded===p.id&&<ul className="project-details" id={'details-'+p.id}>{p.details.map(d=><li key={d}>{d}</li>)}</ul>}
   <div className="action-links">{p.links.map(([label,url])=><a href={url} key={url} target="_blank" rel="noopener noreferrer">{label} ↗</a>)}</div>
  </article>)}</div>
  <a className="text-link" href="https://github.com/KingCosmic" target="_blank" rel="noopener noreferrer">Explore more repositories on GitHub ↗</a>
 </div>;
}
