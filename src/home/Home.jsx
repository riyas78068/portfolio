import React from 'react'
import { img } from '../image/image'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className='min-h-screen bg-slate-950 text-white'>
      <div className='mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center'>
        <div className='space-y-8'>
          <div className='inline-flex rounded-full bg-amber-300/15 px-4 py-2 text-sm font-semibold text-amber-300 ring-1 ring-amber-300/25'>
            Frontend + React • Backend + Express
          </div>
          <div className='space-y-4'>
            <h1 className='text-4xl font-extrabold tracking-tight sm:text-5xl'>Hi, I’m Mohamed Riyas.</h1>
            <p className='max-w-xl text-lg text-slate-300'>I build clean, interactive web experiences with React, Tailwind CSS, and intuitive design. I create polished portfolio sites and modern apps that feel fast, responsive, and easy to use.</p>
          </div>

          <div className='flex flex-col gap-4 sm:flex-row'>
            <Link to='/about' className='inline-flex items-center justify-center rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200'>About Me</Link>
            <Link to='/project' className='inline-flex items-center justify-center rounded-full border border-amber-300/70 px-6 py-3 text-sm font-semibold text-amber-300 transition hover:bg-amber-300/10'>View Projects</Link>
          </div>

          <div className='grid gap-4 sm:grid-cols-3'>
            <div className='rounded-3xl border border-white/10 bg-white/5 p-5'>
              <p className='text-sm uppercase tracking-[0.3em] text-amber-300'>Projects</p>
              <p className='mt-3 text-2xl font-semibold'>5+ Completed</p>
            </div>
            <div className='rounded-3xl border border-white/10 bg-white/5 p-5'>
              <p className='text-sm uppercase tracking-[0.3em] text-amber-300'>Skills</p>
              <p className='mt-3 text-2xl font-semibold'>React & Express</p>
            </div>
          </div>
        </div>

        <div className='relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/25'>
          <img src={img} alt='Mohamed Riyas' className='mx-auto h-full w-full object-cover rounded-[1.5rem]' />
        </div>
      </div>
    </section>
  )
}

export default Home; 