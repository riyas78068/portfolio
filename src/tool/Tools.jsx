import React from 'react'

const categories = [
  {
    title: 'Frontend',
    items: ['React', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    title: 'Beckend',
    items: ['Node.js', 'Express.js', 'Mongo db',"Neon db"],
  },
  {
    title: 'Tools',
    items: ['VS Code','GitHub','Postman', 'wordpress', 'Excel'],
  },
]

function Tools() {
  return (
    <section className='min-h-screen bg-slate-950 text-slate-100'>
      <div className='mx-auto max-w-6xl px-6 py-16'>
        <div className='max-w-2xl space-y-3'>
          <p className='text-amber-300 text-sm uppercase tracking-[0.3em]'>Toolset</p>
          <h1 className='text-4xl font-bold'>Tools & Technologies</h1>
          <p className='text-slate-400'>The tools I use daily to build modern, efficient websites and interfaces.</p>
        </div>

        <div className='mt-12 grid gap-6 md:grid-cols-3'>
          {categories.map((category) => (
            <div key={category.title} className='rounded-[2rem] border border-white/10 bg-slate-900/80 p-8'>
              <h2 className='text-xl font-semibold text-white'>{category.title}</h2>
              <ul className='mt-6 space-y-3 text-slate-300'>
                {category.items.map((item) => (
                  <li key={item} className='rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3'>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Tools