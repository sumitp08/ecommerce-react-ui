import React from 'react'
import { FaTachometerAlt } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom'
import { adminNavigation, sellerNavigation } from '../../utils';
import classNames from 'classnames';

const Sidebar = () => {
    const pathName = useLocation().pathname;
    const { user } = useSelector((state) => state.auth);
    const isAdmin = user && user?.roles?.includes("ROLE_ADMIN");
    const sideBarLayout = isAdmin ? adminNavigation : sellerNavigation;

    return (
        <div className="flex grow flex-col gap-y-6 overflow-y-auto bg-slate-900 border-r border-slate-800 px-5 py-6">
            <div className="flex items-center gap-3 px-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
                    <FaTachometerAlt className="h-4 w-4 text-white" />
                </div>
                <h1 className="font-montserrat text-white text-lg font-bold tracking-tight">
                    {isAdmin ? "Admin Panel" : "Seller Panel"}
                </h1>
            </div>

            <nav className="flex flex-1 flex-col">
                <ul role="list" className="space-y-1.5">
                    {sideBarLayout.map((item) => {
                        const isActive = pathName === item.href;
                        return (
                            <li key={item.name}>
                                <Link
                                    to={item.href}
                                    className={classNames(
                                        isActive
                                            ? "bg-button-gradient text-white shadow-md"
                                            : "text-slate-400 hover:bg-slate-800/80 hover:text-white",
                                        "group flex items-center gap-x-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-150"
                                    )}
                                >
                                    <item.icon className="text-lg shrink-0" />
                                    {item.name}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </div>
    );
};

export default Sidebar;