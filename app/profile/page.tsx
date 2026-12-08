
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
  return <div className="content-page">
    <h1>Profile</h1>
    <section className="profile-intro">
      <img src="/assets/wootwoot.jpg" alt="" width="80" height="80"/>
      <div><h2>Austyn Studdard</h2><p>Founder, BardsBallad</p><p>14 years of web development experience</p></div>
    </section>
    <h2 className="mt-5">Technical skills</h2>
    <div className="skills-grid">
      {skills.map(skill=><div key={skill.title} className="skill-tile"><img src={skill.icon.slice(4,-1)} alt=""/><div><strong>{skill.title}</strong><span>{skill.years} years</span></div></div>)}
    </div>
  </div>;
}
