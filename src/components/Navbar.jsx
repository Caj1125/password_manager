import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-slate-800 flex justify-around items-center px-2 py-3 text-white'>
        <div className="logo font-bold">
          <span className='text-green-600 text-xl'>&lt;</span>
          <span className='text-xl'>PassOP</span>
          <span className='text-green-600 text-xl'>/&gt;</span>
          </div>
        <ul className='flex items-cente gap-3'>
            <li><a href="/">Home</a></li>
            <li><a href="/">Contact</a></li>
            <li><a href="/">About</a></li>
        </ul>
    </nav>
  )
}

export default Navbar