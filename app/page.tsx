'use client'

import Link from 'next/link';
import React from 'react';

import './screen.css'

export default function Home() {
  const [active, setActive] = React.useState<number>(1);

  return (
    <div className='w-full h-full flex flex-col justify-between bg-[#212529]'>
      {/* Header */}
      <header className='flex justify-between items-center px-8 pt-3'>
        <section className='flex items-center'>
          <div className='flex items-center bg-[#495057] rounded-full p-0.5 mr-2'>
            <button
              className="w-10 h-10 aspect-square rounded-full p-0.5 text-transparent bg-cover bg-center"
              style={{
                backgroundImage: `radial-gradient(transparent 65%, hsl(0 0% 0%) 0), url(/assets/pfp-2.jpg)`,
                textIndent: '100vw'
              }}
            >
            </button>
          </div>
          <p className='text-sm'>Austyn</p>
        </section>

        <section className="flex items-center gap-4">
          <time className="font-bold text-sm" dateTime="11:11">
            6:12<small className="text-xs">PM</small>
          </time>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="text-current">
            <path fill="currentColor" d="M12 21q-1.05 0-1.775-.725T9.5 18.5t.725-1.775T12 16t1.775.725t.725 1.775t-.725 1.775T12 21m0-11q1.875 0 3.563.6t3.062 1.65q.5.375.513.988T18.7 14.3q-.425.425-1.05.438t-1.125-.338q-.95-.65-2.1-1.025T12 13t-2.425.375t-2.1 1.025q-.5.35-1.125.325t-1.05-.45q-.425-.45-.425-1.062t.5-.988q1.375-1.05 3.063-1.638T12 10m0-6q3.125 0 5.888 1.025t4.962 2.9q.5.425.525 1.05t-.425 1.075q-.425.425-1.05.438t-1.125-.388q-1.8-1.475-4.037-2.287T12 7t-4.737.813T3.225 10.1q-.5.4-1.125.388t-1.05-.438Q.6 9.6.625 8.975t.525-1.05q2.2-1.875 4.963-2.9T12 4" />
          </svg>
          <div className="flex items-center gap-1">
            <p className="text-sm">50<small className="text-xs">%</small></p>
            <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24">
              <path fill="currentColor" d="M5.289 16.116q-.344 0-.576-.233t-.232-.575v-1.616H3v-3.384h1.48v-1.62q0-.344.233-.574q.232-.23.576-.23h14.903q.344 0 .576.233t.232.575v6.613q0 .35-.232.58t-.576.23zm.173-1H13V8.885H5.462z" />
            </svg>
          </div>
        </section>
      </header>

      {/* Main Content */}
      <div
        id="scroller"
        className="flex items-start overflow-x-scroll overflow-y-hidden px-8 py-2 scrollbar-thin"
        style={{
          scrollPadding: '0 2rem'
        }}
      >
        <ul className="flex gap-3 list-none m-0 p-0">

          {[
            { id: 1, src: "/assets/hyper.jpg", title: "About Me", link: "/profile" },
            { id: 2, src: "/assets/project-forge.webp", title: "Projects", link: "/projects" },
            { id: 3, src: "/assets/work-exp-2.jpg", title: "Work Exp", link: "/work" },
          ].map((game, index) => (
            <li
              key={game.id}
              onPointerEnter={() => setActive(game.id)}
              className={`flex-shrink-0 snap-start cursor-pointer hover:scale-105 transition-transform duration-300`}
            >
              <Link key={game.id} href={game.link || '#'} aria-label={game.title}>
                <figure className="flex flex-col-reverse gap-2">
                  <img 
                    src={game.src}
                    alt=""
                    className={`${(active == game.id) ? 'active': ''}  bg-gray-200 dark:bg-gray-800 aspect-square object-cover`}
                    style={{ height: '15cqb', width: '15cqb' }}
                  />
                  <figcaption className="text-center whitespace-nowrap text-sm font-medium text-blue-700 dark:text-blue-300 tracking-wide transition-all duration-500 ease-out delay-200">
                    {game.title}
                  </figcaption>
                </figure>
              </Link>
            </li>
          ))}
          
          {/* Spacer after */}
          <li className="flex-shrink-0" style={{ width: '5cqi' }}></li>
        </ul>
      </div>

      {/* Footer */}
      <footer className="flex justify-center items-center gap-3 pb-3">
        <Link href='/discord' className="w-9 h-9 cursor-pointer aspect-square rounded-full border-transparent bg-[#495057] dark:hover:bg-gray-700 flex-shrink-0 border-0 p-0 flex items-center justify-center">
          <img src="/assets/discord-2.svg" alt="Discord Logo" className="w-8 h-8 object-contain" />
        </Link>
        
        <Link href='https://github.com/KingCosmic' target='blank' className="w-9 h-9 cursor-pointer aspect-square rounded-full border-transparent bg-[#495057] dark:hover:bg-gray-700 flex-shrink-0 border-0 p-0 flex items-center justify-center">
          <img src="/assets/github-1.svg" alt="Discord Logo" className="w-8 h-8 object-contain" />
        </Link>
        
        <Link href='https://www.linkedin.com/in/austynstuddard/' target='blank' className="w-9 h-9 cursor-pointer aspect-square rounded-full border-transparent bg-[#495057] dark:hover:bg-gray-700 flex-shrink-0 border-0 p-0 flex items-center justify-center">
          <img src="/assets/linkedin-1.svg" alt="LinkedIn Logo" className="w-9 h-9 object-contain" />
        </Link>
        
        <Link href='mailto:contact@austynstuddard.com' target='blank' className="w-9 h-9 cursor-pointer aspect-square rounded-full border-transparent bg-[#495057] dark:hover:bg-gray-700 flex-shrink-0 border-0 p-0 flex items-center justify-center">
          <img src="/assets/email-2.svg" alt="Discord Logo" className="w-9 h-9 object-contain" />
        </Link>

        <Link href='/offline' className="w-9 h-9 cursor-pointer aspect-square rounded-full border-transparent bg-[#495057] dark:hover:bg-gray-700 flex-shrink-0 border-0 p-0 flex items-center justify-center">
          <svg className="w-3/5 h-auto" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
            <path fill="currentColor" d="M11 13V3h2v10zm1 8q-1.85 0-3.488-.712T5.65 18.35t-1.937-2.863T3 12q0-2 .825-3.775T6.15 5.15l1.4 1.4q-1.2 1-1.875 2.425T5 12q0 2.9 2.05 4.95T12 19q2.925 0 4.963-2.05T19 12q0-1.6-.663-3.025T16.45 6.55l1.4-1.4q1.5 1.3 2.325 3.075T21 12q0 1.85-.713 3.488t-1.925 2.862t-2.85 1.938T12 21" />
          </svg>
        </Link>
      </footer>

      <style jsx>{`
        /* Button styles */

      /* Scrollbar styling */
      .scrollbar-thin::-webkit-scrollbar {
        width: 12px;
        height: 12px;
      }

      .scrollbar-thin::-webkit-scrollbar-track {
        border-radius: 8px;
      }

      .scrollbar-thin::-webkit-scrollbar-thumb {
        background: color-mix(in srgb, light-dark(hsl(0 0% 21.2%), hsl(0 0% 8%)), #0000 50%);
        border-radius: 8px;
        /* outline matches surface-1 */
        border: 2px solid hsl(0 0% 0%);
        transition: background 0.2s ease, border 0.2s ease;
      }

      .scrollbar-thin::-webkit-scrollbar-thumb:hover {
        /* surface-4 = gray-9 = hsl(0 0% 21.2%) */
        background: hsl(0 0% 21.2%);
        /* border matches surface-2 = gray-11 = hsl(0 0% 8%) */
        border-color: hsl(0 0% 8%);
      }

      /* Firefox */
      .scrollbar-thin {
        scrollbar-width: thin;
        /* thumb (surface-3), track (surface-1) */
        scrollbar-color: hsl(0 0% 8%) #212529;
      }
        
        
        @media (hover: hover) {
          .scrollbar-thin::-webkit-scrollbar {
            opacity: 0.5;
          }
          
          .scrollbar-thin::-webkit-scrollbar:hover {
            opacity: 1;
          }
          
          .scrollbar-thin:hover::-webkit-scrollbar-thumb {
            background: rgb(156 163 175);
          }
        }
      `}</style>
    </div>
  )
}
