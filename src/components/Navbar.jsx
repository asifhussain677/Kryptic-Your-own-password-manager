import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-slate-800 text-white'>
        <div className="mycontainer  flex justify-between items-center px-4 py-5 h-14">
        <div className='logo font-bold text-2xl'>
            <span className='text-green-500'>&lt;</span>
            Kryp
            <span className='text-green-500'>Tic/ &gt;</span>
            
            </div>
        {/* <ul>
            <li className='flex gap-6'>
                <a className='hover:font-bold' href="/">Home</a>
                <a className='hover:font-bold' href="/">About</a>
                <a className='hover:font-bold' href="/">Contact Us</a>
            </li>
        </ul> */}
        <button className='text-white flex  my-5 rounded-md justify-between items-center hover:font-bold'>
            <img className='invert p-1 w-10  'src="/icons/github.svg" alt="github logo" />
            <span>Github</span>
        </button>
        </div>
    </nav>
  )
}

export default Navbar
