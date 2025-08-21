import Link from 'next/link'
import React from 'react'

export default function NavBar() {
  return (
    <nav className='bg-[#fefae0]'>
          <div className="flex justify-between px-5 py-3 items-center">
              <div className="text-2xl font-bold">Simple Project</div>
              <ul className='flex items-center gap-14'>
                  <Link href={"/"} className='font-semibold'>Home</Link>
                  <Link href={"/products"} className='font-semibold'>Products</Link>
                  <Link href={"/dashboard"} className='font-semibold'>Dashboard</Link>
              </ul>
              <div className="flex gap-4">
                  <button className='text-lg font-semibold bg-[#d4a373] px-4 py-1 rounded-sm text-white cursor-pointer'>Login</button>
                  <button className='text-lg font-semibold bg-[#d4a373] px-4 py-1 rounded-sm text-white cursor-pointer'>Register</button>
              </div>
          </div>
    </nav>
  )
}
