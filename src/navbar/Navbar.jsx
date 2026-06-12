import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className='sticky top-0 z-50 bg-slate-950/95 backdrop-blur border-b border-amber-500/20 shadow-xl'>
      <div className='mx-auto flex max-w-7xl items-center justify-between px-6 py-4'>
        <Link to='/' className='text-amber-300 font-bold text-2xl'>Riyas Portfolio</Link>

        <div className='hidden items-center gap-8 text-sm text-slate-100 md:flex'>
          <Link to='/' className='transition hover:text-amber-300'>Home</Link>
          <Link to='/about' className='transition hover:text-amber-300'>About</Link>
          <Link to='/project' className='transition hover:text-amber-300'>Project</Link>
          <Link to='/resume' className='transition hover:text-amber-300'>Resume</Link>
          <Link to='/tools' className='transition hover:text-amber-300'>Tools</Link>
        </div>

        <button
          className='inline-flex items-center justify-center rounded-xl border border-amber-400/30 bg-amber-300/10 p-2 text-amber-300 md:hidden'
          onClick={() => setOpen(!open)}
          aria-label='Toggle navigation menu'
        >
          <span className='sr-only'>Open menu</span>
          {open ? (
            <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M6 18L18 6M6 6l12 12' />
            </svg>
          ) : (
            <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h16M4 18h16' />
            </svg>
          )}
        </button>
      </div>

      <div className={`${open ? 'block' : 'hidden'} md:hidden border-t border-amber-400/20 bg-slate-950/95 px-6 py-4`}> 
        <ul className='space-y-4 text-slate-100 text-lg'>
          <li>
            <Link to='/' onClick={() => setOpen(false)} className='block transition hover:text-amber-300'>Home</Link>
          </li>
          <li>
            <Link to='/about' onClick={() => setOpen(false)} className='block transition hover:text-amber-300'>About</Link>
          </li>
          <li>
            <Link to='/project' onClick={() => setOpen(false)} className='block transition hover:text-amber-300'>Project</Link>
          </li>
          <li>
            <Link to='/resume' onClick={() => setOpen(false)} className='block transition hover:text-amber-300'>Resume</Link>
          </li>
          <li>
            <Link to='/tools' onClick={() => setOpen(false)} className='block transition hover:text-amber-300'>Tools</Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar