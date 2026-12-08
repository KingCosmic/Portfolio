'use client'

import { useState } from 'react';


/* Array of Projects I can openly speak about and share code. */
const OSProjects = [
  {
    title:"BardsBallad",
    categories: ['Web Dev', 'backend'],
    photo:"/assets/projects/bardsballad.png",
    link: 'https://bardsballad.com',
  },
  {
    title: 'TinyQuotes',
    categories: ['Web Dev'],
    photo: '/assets/projects/tinyquotes.png',
    link: 'https://github.com/KingCosmic/tinyquotes'
  },
  {
    title: 'Vanguard',
    categories: ['Game Dev'],
    photo: '/assets/projects/vanguard.png',
    link: 'https://github.com/KingCosmic/Vanguard'
  }
];

const categories = ['All','Game Dev','Web Dev','backend'];
export default function ProjectsPage() {
  const [filter,setFilter] = useState('All');
  const results = OSProjects.filter(project=>filter==='All'||project.categories.includes(filter));
  return <div className="content-page">
    <h1>Projects</h1>
    <div className="project-filters" aria-label="Project filters">{categories.map(category=><button key={category} type="button" aria-pressed={filter===category} onClick={()=>setFilter(category)}>{category==='backend'?'Backend':category}</button>)}</div>
    <div className="project-grid">{results.map(project=><a className="project-card" href={project.link} key={project.title} target="_blank" rel="noopener noreferrer"><img src={project.photo} alt=""/><div><h2>{project.title} ↗</h2><p>{project.categories.join(' · ')}</p></div></a>)}</div>
  </div>;
}
