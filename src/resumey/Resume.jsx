import React from 'react'

function Resume() {
  return (
    <section className='min-h-screen bg-slate-950 text-slate-100'>
      <div className='mx-auto max-w-6xl px-6 py-16'>
        <div className='mx-auto max-w-3xl space-y-3'>
          <p className='text-amber-300 text-sm uppercase tracking-[0.3em]'>Professional Journey</p>
          <h1 className='text-4xl font-bold'>Resume</h1>
          <p className='text-slate-400'>A summary of my skills, experience, and education in fullstack development.</p>
        </div>

        <div className='mt-2 grid gap-3'>
          <div className="w-full text-white font-sans px-4 py-10">
            <div className="max-w-3xl mx-auto space-y-3">

        {/* Header */}
        <div className="bg-[#161b27] rounded-2xl px-8 py-8 border border-white/5">
          <h1 className="text-4xl font-bold tracking-tight">Mohamed Riyas</h1>
          <p className="text-amber-400 font-medium mt-1">MERN Stack Developer</p>
          <p className="text-white/50 text-sm mt-1">Cuddalore, Tamil Nadu</p>
          <div className="flex flex-wrap gap-3 mt-4 text-sm text-white/60">
            <a href="tel:+917806854182" className="hover:text-amber-400 transition-colors">
              +91 78068 54182
            </a>
            <span className="text-white/20">·</span>
            <a href="mailto:mohamedriyas78612@gmail.com" className="hover:text-amber-400 transition-colors">
              mohamedriyas78612@gmail.com
            </a>
            <span className="text-white/20">·</span>
            <a href="https://www.linkedin.com/in/mohamed-riyas-0a284a391" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors">
              LinkedIn
            </a>
            <span className="text-white/20">·</span>
            <a href="https://github.com/riyas78068" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors">
              GitHub
            </a>
          </div>
        </div>

        {/* Profile Summary */}
        <Section title="Profile Summary">
          <p className="text-white/70 leading-relaxed text-sm">
            Motivated BCA final-year student with strong knowledge in web development and the MERN stack
            (MongoDB, Express.js, React.js, Node.js). Seeking an entry-level software developer role to
            apply technical skills and contribute to organisational growth.
          </p>
        </Section>
        {/* Education */}
        <Section title="Education">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-amber-400 font-semibold">Bachelor of Computer Applications (BCA)</p>
              <p className="text-white/60 text-sm mt-0.5">MRK College of Arts and Science, Pazhanjanallur</p>
            </div>
            <span className="text-white/50 text-sm">65%</span>
          </div>
        </Section>

        {/* Skills */}
        <Section title="Skills">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-3">Technical</p>
              <div className="space-y-2">
                {[
                  ["Frontend", "HTML · CSS · JavaScript · React.js"],
                  ["Backend", "Node.js · Express.js"],
                  ["Database", "MongoDB"],
                  ["Tools", "Git · GitHub · Postman · Wordpress"],
                ].map(([label, val]) => (
                  <div key={label} className="flex gap-2 text-sm">
                    <span className="text-white/40 w-20 shrink-0">{label}</span>
                    <span className="text-white/80">{val}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-3">Soft Skills</p>
              <ul className="space-y-2 text-sm text-white/70">
                <li className="flex gap-2"><span className="text-amber-400/60">▸</span> Communication — explaining ideas, collaborating in teams</li>
                <li className="flex gap-2"><span className="text-amber-400/60">▸</span> Problem-Solving — debugging code, fixing errors</li>
              </ul>
            </div>
          </div>
        </Section>

        {/* Internship */}
        <Section title="Internship">
          <div>
            <p className="text-amber-400 font-semibold">MERN Stack Developer</p>
            <p className="text-white/50 text-sm mb-3">Revamp Academy · Online</p>
            <p className="text-white/70 text-sm leading-relaxed">
              Gained hands-on experience building full-stack web applications using the MERN stack.
              Developed responsive UIs with React.js, backend services with Node.js and Express.js for
              routing, authentication, and API integration. Designed MongoDB schemas and implemented CRUD
              operations. Built user authentication with JWT.
            </p>
          </div>
        </Section>

        {/* Projects */}
        <Section title="Projects">
          <div className="space-y-6">
            <ProjectCard
              name="StoreHub — E-commerce Platform"
              demo="https://storehub-main.vercel.app"
              repo="https://github.com/riyas78068/storehub-main.git"
              bullets={[
                "Full-stack e-commerce platform on the MERN stack with secure user authentication.",
                "REST APIs for product management, user login, and order processing.",
                "CRUD operations for products and users using MongoDB.",
                "Responsive React.js frontend with improved UX.",
              ]}
            />
            <ProjectCard
              name="Arabia Billing System"
              demo="https://arabia-billing.vercel.app/"
              repo="https://github.com/riyas78068/ArabiaBilling"
              bullets={[
                "Responsive billing management frontend built with React.js.",
                "Interactive components for billing, customer names, and invoice generation.",
                "Simplified restaurant invoice management for a local business.",
                "Deployed on Vercel with GitHub version control.",
              ]}
            />
          </div>
        </Section>
       {/* Achievements */}
        <Section title="Achievements">
          <ul className="space-y-2 text-sm text-white/70">
            {[
              "Built 2+ full-stack MERN applications.",
              "Completed internship in full-stack web development.",
              "Continuously improving skills in modern web technologies.",
            ].map((a) => (
              <li key={a} className="flex gap-2">
                <span className="text-amber-400/60 mt-0.5">▸</span>
                {a}
              </li>
            ))}
          </ul>
        </Section>

      </div>
          </div>

           </div>
      </div>
    </section>
  )
}
function Section({ title, children }) {
  return (
    <div className="mx-auto max-w-3xl bg-[#161b27] rounded-2xl px-8 py-7 border border-white/5">
      <h2 className="text-lg font-bold text-white mb-5">{title}</h2>
      {children}
    </div>
  );
}

function Role({ title, period, bullets }) {
  return (
    <div>
      <p className="text-amber-400 font-semibold">{title}</p>
      <p className="text-white/50 text-sm mb-3">{period}</p>
      <ul className="space-y-2">
        {bullets.map((b) => (
          <li key={b} className="flex gap-2 text-sm text-white/70">
            <span className="text-white/30 mt-0.5">•</span>
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ name, demo, repo, bullets }) {
  return (
    <div>
      <p className="text-amber-400 font-semibold">{name}</p>
      <div className="flex gap-4 text-xs mt-1 mb-3">
        <a href={demo} target="_blank" rel="noreferrer" className="text-white/40 hover:text-amber-400 transition-colors">
          Live Demo ↗
        </a>
        <a href={repo} target="_blank" rel="noreferrer" className="text-white/40 hover:text-amber-400 transition-colors">
          GitHub ↗
        </a>
      </div>
      <ul className="space-y-2">
        {bullets.map((b) => (
          <li key={b} className="flex gap-2 text-sm text-white/70">
            <span className="text-white/30 mt-0.5">•</span>
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Resume