import React from 'react'
import { FaBars } from 'react-icons/fa'

export default function DashboardNavBar({toggleSidebar}) {
  return (
       <div className="flex bg-[#fefae0] items-center justify-between px-4 py-3 shadow-md sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="text-2xl font-bold">E-Commerce</div>
      </div>
      <h2 className="hidden md:block text-2xl font-semibold">Dashboard</h2>

      <button onClick={toggleSidebar} className="md:hidden text-2xl text-textPrimary">
        <FaBars />
      </button>
    </div>
  )
}
