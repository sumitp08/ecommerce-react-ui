import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { FaShoppingBag, FaUser } from 'react-icons/fa'

const tabs = [
    { name: "My Profile", href: "/profile", icon: FaUser, end: true },
    { name: "My Orders", href: "/profile/orders", icon: FaShoppingBag, end: false },
];

const ProfileLayout = () => {
  return (
    <div className='lg:px-14 sm:px-8 px-4 py-10 min-h-[calc(100vh-70px)]'>
        <div className='max-w-5xl mx-auto'>
            <div className='flex gap-2 border-b border-slate-300 mb-8'>
                {tabs.map((tab) => (
                    <NavLink
                        key={tab.href}
                        to={tab.href}
                        end={tab.end}
                        className={({ isActive }) =>
                            `flex items-center gap-2 px-4 py-2 -mb-px font-semibold border-b-2 transition-colors duration-150 ${
                                isActive
                                    ? "border-custom-blue text-custom-blue"
                                    : "border-transparent text-slate-600 hover:text-slate-900"
                            }`
                        }>
                            <tab.icon />
                            {tab.name}
                    </NavLink>
                ))}
            </div>

            <Outlet />
        </div>
    </div>
  )
}

export default ProfileLayout
