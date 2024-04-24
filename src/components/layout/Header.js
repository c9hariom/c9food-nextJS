import React from 'react'
import Link from 'next/link'

const Header = () => {
  return (
    <div>
      <header className='flex items-center justify-between'>
        <Link href="/" className='text-primary font-semibold text-2xl'>c9Foods
        </Link>
        <nav className='flex gap-8 font-semibold text-gray-500 py-2'>
          <Link href="/">Home</Link>
          <Link href="/">Menu</Link>
          <Link href="/">About</Link>
          <Link href="/">Contact</Link>
          <Link href="/" className='bg-primary text-white px-4 rounded-full'>Login</Link>
        </nav>
      </header>
    </div>
  )
}

export default Header
