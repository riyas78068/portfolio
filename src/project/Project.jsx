import React from 'react'
import { Link } from 'react-router-dom'

const projects = [
  
  {
    title: 'E-commerce Store',
    description: "A full-stack MERN application with secure user authentication, product management, and responsive design.",
    tech: ' React · Express · MongoDB ',
    link: "https://storehub-main.vercel.app/",
  },
  {
    title: 'Billing System',
    description:" A responsive billing management system for restaurants, featuring interactive components and invoice generation.",
    tech: 'React · Tailwind',
    link: "https://arabia-billing.vercel.app/"
  },
  {
    title: 'Food Store',
    description:" A simple food store landing website with a clean design and great user experience.",
    tech: 'HTML · CSS · JavaScript',
    link: "https://riyas78068.github.io/Food/"
  },
  {
    title: 'Personal Portfolio',
    description: 'A modern portfolio website with an interactive hero, responsive layouts, and smooth navigation.',
    tech: 'React · Tailwind · Vite',
    link: "https://portfolio-nu-woad-ribgnblrhz.vercel.app/"
  },
  {
    title: 'Fresh Bite',
    description: 'A modern restaurant website with an intuitive interface and menu.',
    tech: 'React · Tailwind',
    link:"https://riyas78068.github.io/Fresh-Bite",
  },
]

function Project() {
  return (
    <section className='min-h-screen bg-slate-950 text-slate-100'>
      <div className='mx-auto max-w-6xl px-6 py-16'>
        <div className='max-w-2xl space-y-3'>
          <p className='text-amber-300 text-sm uppercase tracking-[0.3em]'>Selected Work</p>
          <h1 className='text-4xl font-bold'>Featured Projects</h1>
          <p className='text-slate-400'>Projects built with a focus on responsive design, clean interactions, and polished UI.</p>
        </div>

        <div className='mt-12 grid gap-6 md:grid-cols-2'>
          {projects.map((project) => (
            <article key={project.title} className='group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 transition hover:-translate-y-1 hover:bg-slate-900'>
              <div className='mb-4 flex items-center justify-between text-sm text-amber-300'>
                <p className='font-semibold'>{project.title}</p>
                <span className='rounded-full bg-amber-300/10 px-3 py-1 text-amber-200'>{project.tech}</span>
              </div>
              <p className='text-slate-300'>{project.description}</p>
              <div className='mt-8 flex items-center gap-3'>
                <Link to={project.link} target="_blank" rel="noreferrer"> <button className='inline-flex items-center rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200'>View Case</button></Link>
                <span className='text-xs uppercase tracking-[0.3em] text-slate-500'>Design + Code</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Project