import React from 'react'
import { Avatar } from '@mui/material'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { FaIdBadge, FaUserShield } from 'react-icons/fa'
import { MdOutlineEmail } from 'react-icons/md'
import BecomeSellerCard from './BecomeSellerCard'
import ProfileAddresses from './ProfileAddresses'

const ROLE_STYLES = {
    ROLE_ADMIN: { label: "Admin", className: "bg-rose-100 text-rose-700" },
    ROLE_SELLER: { label: "Seller", className: "bg-amber-100 text-amber-700" },
    ROLE_USER: { label: "User", className: "bg-blue-100 text-blue-700" },
};

const Profile = () => {
    const { user } = useSelector((state) => state.auth);

    const roles = user?.roles || [];
    const isAdmin = roles.includes("ROLE_ADMIN");
    const isSeller = roles.includes("ROLE_SELLER");

    // same destinations UserMenu uses for the panel link
    const panelLink = isAdmin ? "/admin" : "/admin/orders";
    const panelLabel = isAdmin ? "Admin Panel" : "Seller Panel";

  return (
    <div className='space-y-8'>
        {/* Account card */}
        <div className='shadow-custom rounded-lg p-6 flex flex-col sm:flex-row sm:items-center gap-6'>
            <Avatar sx={{ width: 80, height: 80, fontSize: 32 }}>
                {user?.username?.charAt(0)?.toUpperCase()}
            </Avatar>

            <div className='flex-1 space-y-2'>
                <h1 className='text-2xl font-bold text-slate-800'>
                    {user?.username}
                </h1>

                <div className='flex flex-wrap gap-2'>
                    {roles.map((role) => {
                        const style = ROLE_STYLES[role] || {
                            label: role,
                            className: "bg-slate-100 text-slate-700",
                        };
                        return (
                            <span
                                key={role}
                                className={`px-2 py-1 text-xs font-semibold rounded-full ${style.className}`}>
                                {style.label}
                            </span>
                        );
                    })}
                </div>

                <div className='text-slate-600 text-sm space-y-1 pt-1'>
                    {user?.email && (
                        <p className='flex items-center gap-2'>
                            <MdOutlineEmail className='text-lg' /> {user.email}
                        </p>
                    )}
                    <p className='flex items-center gap-2'>
                        <FaIdBadge className='text-lg' /> User ID: {user?.id}
                    </p>
                </div>
            </div>

            {(isAdmin || isSeller) && (
                <Link
                    to={panelLink}
                    className='flex items-center justify-center gap-2 bg-button-gradient text-white font-semibold px-4 py-2 rounded-xs'>
                        <FaUserShield />
                        {panelLabel}
                </Link>
            )}
        </div>

        {/* Become a Seller application card (visible to ROLE_USER only) */}
        <BecomeSellerCard isSeller={isSeller} isAdmin={isAdmin} />

        {/* Saved addresses */}
        <ProfileAddresses />
    </div>
  )
}

export default Profile
