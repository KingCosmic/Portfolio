
const Expierences = [
  {
    company: 'BardsBallad',
    link: 'https://bardsballad.com',
    role: 'Founder & Lead Developer',
    duration: 'Mar 2018 - Present',
    tech: ['React', 'Tailwindcss', 'Node.js', 'Express', 'SQL', 'Prisma', 'Docker'],
    points: [
      "Founded and led the development of BardsBallad, a platform for Dungeons & Dragons players and Dungeon Masters.",
      "Designed and implemented core features including Character Sheets, and the System Editor.",
      "Managed a group of developers, overseeing project timelines and ensuring high-quality code standards.",
    ]
  },
  {
    company: 'Sin Tiempo',
    link: 'https://www.sintiempo.dev',
    role: 'Game Developer',
    duration: 'Jan 2023 - Dec 2024',
    tech: ['Phaser', 'Unity', 'C#', 'Godot', 'GDScript'],
    points: [
      "Developed multiple 2D games using Phaser and Unity, focusing on gameplay mechanics and user experience.",
      "Collaborated with artists and designers to create engaging game content.",
      "Optimized game performance across various platforms, ensuring smooth gameplay experiences.",
    ]
  },
  {
    company: 'Atlantis World',
    link: 'https://web3index.com/company/atlantisworld',
    role: 'Senior Full Stack Developer',
    duration: 'Jan 2020 - Dec 2022',
    tech: ['React', 'Node.js', 'GraphQL', 'MongoDB', 'Docker'],
    points: [
      'Helped lead the development of Atlantis World, a virtual world platform.',
      'Implemented key features such as real-time chat, user profiles, and virtual events.',
      'Worked closely with the design team to ensure a cohesive and engaging user experience.',
    ]
  },
  {
    company: 'Treeverse',
    link: 'https://treeverse.net/',
    role: 'Full Stack Developer - Contract',
    duration: 'Jan 2019 - Dec 2019',
    tech: ['Phaser.js', 'Node.js', 'Express.js', 'WebSocket', 'MongoDB'],
    points: [
      'Contributed to the development of Treeverse, a social networking platform.',
      'Built and maintained RESTful APIs, ensuring efficient data retrieval and manipulation.',
      'Collaborated with cross-functional teams to deliver new features and improvements.',
    ]
  },
  {
    company: 'EZLGG',
    link: 'https://www.facebook.com/EZLOfficial/',
    role: 'Junior Developer',
    duration: 'Jun 2016 - Dec 2018',
    tech: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'PHP', 'MySQL'],
    points: [
      'Assisted in the development and maintenance of EZLGG, an eSports platform.',
      'Implemented front-end features and optimized website performance.',
      'Worked with senior developers to learn best practices and improve coding skills.',
    ]
  }
]

export default function WorkPage() {
  return (
    <div className="w-full h-full flex text-base p-4 overflow-y-scroll scrollbar-thin">
      <div>
        {Expierences.map((exp, index) => (
          <div key={index} className="mb-6">
            <h2 className="text-2xl font-semibold text-blue-500 mb-1">
              <a href={exp.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {exp.company}
              </a>
            </h2>
            <p className="text-sm text-gray-400 mb-1">{exp.role} | {exp.duration}</p>
            <div className="flex flex-wrap gap-2 mb-2">
              {exp.tech.map((tech, techIndex) => (
                <span key={techIndex} className="bg-gray-700 text-gray-200 text-xs px-2 py-1 rounded">
                  {tech}
                </span>
              ))}
            </div>
            <ul className="list-disc list-inside space-y-1">
              {exp.points.map((point, pointIndex) => (
                <li key={pointIndex}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}