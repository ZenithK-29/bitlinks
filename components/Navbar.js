import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className='h-16 bg-purple-600 flex justify-between px-3 items-center gap-4 text-white'>
        <div className="logo font-bold text-xl">
          <Link href="/">BitLinks</Link>
          </div>
      <ul className='flex justify-center items-center gap-4'>
        <Link href="/"><li>Home</li></Link>
        <Link href="/"><li>About</li></Link>
        <Link href="/shorten"><li>Shorten</li></Link>
        <Link href="/contact"><li>Contact Us</li></Link>

        <li className='flex gap-4'>
            <Link href="/shorten"><button className="bg-purple-400 rounded-lg p-2 font-medium">Try Now</button></Link>
            <Link href="/github"><button className="bg-purple-400 rounded-lg p-2 font-medium">GitHub</button></Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
