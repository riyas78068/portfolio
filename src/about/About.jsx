import React from 'react'

function About() {
  return (
    <section className='min-h-screen bg-slate-950 text-slate-100'>
      <div className='mx-auto max-w-6xl px-6 py-16'>
        <div className='grid gap-10 md:grid-cols-[1.1fr_0.9fr] items-center'>
          <div className='space-y-6'>
            <p className='text-amber-300 text-sm uppercase tracking-[0.3em]'>About Me</p>
            <h1 className='text-4xl font-bold'>I build thoughtful, polished web experiences.</h1>
            <p className='text-slate-400 text-lg leading-8'>I’m Mohamed Riyas, a fullstack developer passionate about creating interfaces that feel fast, intuitive, and beautiful.specialize in building secure, scalable, and high-performance backend solutions for modern web applications.</p>

            <div className='grid gap-4 sm:grid-cols-2'>
              <div className='rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6'>
                <p className='text-sm uppercase tracking-[0.3em] text-amber-300'>Focus</p>
                <p className='mt-3 text-2xl font-semibold text-white'>UI & Performance</p>
                <p className='mt-2 text-slate-400'>Balancing beautiful visuals with fast, usable interactions.</p>
              </div>
            </div>
          </div>

          <div className='rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/20'>
            <h2 className='text-2xl font-bold text-white'>What I Do</h2>
            <ul className='mt-6 space-y-4 text-slate-300'>
              <li className='rounded-3xl border border-white/10 bg-slate-950/60 px-5 py-4'>
                <span className='font-semibold text-white'>UI Development</span>
                <p className='mt-2 text-slate-400'>Craft responsive, accessible interfaces with React and Tailwind.</p>
              </li>
              <li className='rounded-3xl border border-white/10 bg-slate-950/60 px-5 py-4'>
                <span className='font-semibold text-white'>Performance</span>
                <p className='mt-2 text-slate-400'>Optimize apps for smooth interactions and fast loading times.</p>
              </li>
              <li className='rounded-3xl border border-white/10 bg-slate-950/60 px-5 py-4'>
                <span className='font-semibold text-white'>Server</span>
                <p className='mt-2 text-slate-400'>Develop powerful and scalable backend solutions that ensure web applications run smoothly.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About