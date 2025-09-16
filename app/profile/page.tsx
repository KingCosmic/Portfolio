
const skills = [
  { title: 'javascript', years: 14, icon: 'url(/assets/icons/js.png)' },
  { title: 'typescript', years: 6, icon: 'url(/assets/icons/ts.png)' },
  { title: 'react', years: 6, icon: 'url(/assets/icons/react.png)' },
  { title: 'nextjs', years: 4, icon: 'url(/assets/icons/nextjs.png)' },
  { title: 'nodejs', years: 8, icon: 'url(/assets/icons/nodejs.png)' },
  { title: 'express', years: 8, icon: 'url(/assets/icons/express.png)' },
  { title: 'mongodb', years: 6, icon: 'url(/assets/icons/mongodb.png)' },
  { title: 'sql', years: 4, icon: 'url(/assets/icons/sql.png)' },
  { title: 'html', years: 14, icon: 'url(/assets/icons/html.png)' },
  { title: 'css', years: 14, icon: 'url(/assets/icons/css.png)' },
  { title: 'tailwindcss', years: 4, icon: 'url(/assets/icons/tailwindcss.png)' },
  { title: 'git', years: 10, icon: 'url(/assets/icons/git.png)' },
  { title: 'docker', years: 4, icon: 'url(/assets/icons/docker.png)' },
]

export default function Profile() {
  return (
    <div className="w-full h-full flex flex-row">
      {/* Sidebar */}
      <section className='flex flex-4/12 flex-col p-4'>
        <div className='sw-anim outline-4 outline-solid outline-blue-500 bg-slate-950/50 p-2'>
          <p className='text-base border-l-[3px] border-l-emerald-300 pl-1 text-emerald-300'>Profile</p>
        </div>
        <div className='w-full h-px bg-white my-2' />
        <div className='p-2 cursor-pointer hover:bg-slate-800/50 transition-colors duration-300'>
          <p className='text-base pl-1'>Highlights</p>
        </div>
        <div className='p-2 cursor-pointer hover:bg-slate-800/50 transition-colors duration-300'>
          <p className='text-base pl-1'>Personality</p>
        </div>
        <div className='w-full h-px bg-white my-2' />
        <div className='p-2'>
          <p className='text-sm pl-1'>Lorem Ipsum</p>
        </div>
        <div className='p-2'>
          <p className='text-sm pl-1'>Dolor Set</p>
        </div>
        <div className='p-2'>
          <p className='text-sm pl-1'>Lorem Ipsum</p>
        </div>
        <div className='p-2'>
          <p className='text-sm pl-1'>Dolor Set</p>
        </div>
        <div className='p-2'>
          <p className='text-sm pl-1'>Lorem Ipsum</p>
        </div>
        <div className='p-2'>
          <p className='text-sm pl-1'>Dolor Set</p>
        </div>
      </section>

      <section className='flex flex-8/12 flex-col p-4 bg-slate-950/50 overflow-y-scroll scrollbar-thin'>
        <section className='flex'>
          <button className="size-24 bg-[url('/assets/wootwoot.jpg')] bg-cover bg-center">
            
          </button>
          <div className='text-base flex flex-col ml-4 flex-1'>
            <div className='w-full h-px bg-gray-700' />
            <p className='p-2'>Austyn Studdard</p>
            <div className='w-full h-px bg-gray-700' />
            <p className='p-2'>Founder, BardsBallad</p>
            <div className='w-full h-px bg-gray-700' />
            <p className='p-2 text-sm'>14 years of Web Dev</p>
          </div>
        </section>

        <p className='mt-2 p-2 text-sm'>
          Technical Skills (years experience)
        </p>
        <div className='w-full h-px bg-gray-700 mb-4' />
        <section className='flex flex-row gap-6 flex-wrap px-8'>
          {/* short Work Exp */}
          {skills.map((skill) => (
            <div key={skill.title} title={skill.title} className="flex flex-col items-center gap-2">
              <div title={skill.title} style={{ backgroundImage: skill.icon }} className='size-8 bg-cover bg-center' />
              <p className='text-sm'>{skill.years}</p>
            </div>
          ))}
        </section>
      </section>
    </div>
  )
}