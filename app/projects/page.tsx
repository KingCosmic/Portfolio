'use client'

import { useState } from 'react';
import './projects.css'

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

/* Array of Projects I can speak about but not share code. */
const PrivateProjects = [
  {
    title: 'Marketing Services',
    categories: ['backend'],
    years: 2,
    icon: 'url(/assets/projects/bb.png)',
    description: 'A RESTful API built with Node.js and Express, utilizing MongoDB for data storage. It features user authentication, AWS Integration. The API is designed to support a inhouse marketing team, providing endpoints and ui for email creation, email list management, and testing.',
  },
]

// Array of Category
const gameCategories = [
  {
    title: 'All',
  },
  {
    title: 'Game Dev',
  },
  {
    title: 'Web Dev',
  },
];

function GameCategory(props: any) {
  const { className, title, filter, setFilter } = props;
    return (
      <div
        className={`border border-blue-950 p-2 text-xl ${filter == title ? 'bg-blue-500' : 'bg-gray-600 hover:bg-blue-300 hover:text-black cursor-pointer'} transition-colors duration-300 ease-in-out`}
        onClick={() => setFilter(title)}
      >
        <h2>{title}</h2>
      </div>
    )
}

function GridItem(props: any) {
  const { photo, title } = props;
  return (
    <div>
      <div className='w-full h-56 bg-contain bg-center bg-no-repeat' style={{backgroundImage: `url("${photo}")`}} />
      <p className=''>{title}</p>
   </div>
  )
} 

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All');

  return (
    <div className='w-full h-full flex flex-row'>
      <div className='w-3/12 h-full p-4 overflow-y-scroll scrollbar-thin flex flex-col gap-4'>
        { gameCategories.map((category, index) => <GameCategory key={index} {...category} filter={filter} setFilter={setFilter} /> )}
      </div>

      <div className='w-9/12 h-full p-4 bg-slate-950/50 overflow-y-scroll scrollbar-thin grid grid-cols-2 gap-4'>
        { OSProjects.filter(proj => filter != 'All' ? proj.categories.includes(filter) : true).map((item, index) => <GridItem key={index} {...item} /> )}
      </div>
    </div>
  )
}