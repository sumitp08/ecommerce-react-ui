import { Badge } from "@mui/material";
import { useState } from "react";
import { FaShoppingCart, FaSignInAlt, FaStore } from "react-icons/fa";
import { IoIosMenu } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import UserMenu from "../UserMenu";

const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
];

const Navbar = () => {
    const path = useLocation().pathname;
    const [navbarOpen, setNavbarOpen] = useState(false);
    const { cart } = useSelector((state) => state.carts);
    const { user } = useSelector((state) => state.auth);

    return (
        <header className="h-[72px] bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white z-50 flex items-center sticky top-0 shadow-sm">
            <div className="max-w-7xl mx-auto lg:px-10 sm:px-6 px-4 w-full flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2.5 text-xl font-bold tracking-tight group">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                        <FaStore className="text-lg text-white" />
                    </div>
                    <span className="font-montserrat text-white">E-Shop</span>
                </Link>

                <ul
                    className={`flex sm:gap-8 gap-4 sm:items-center sm:static absolute left-0 top-[72px] sm:shadow-none shadow-xl border-b sm:border-none border-slate-800 ${
                        navbarOpen ? "h-fit py-5" : "h-0 overflow-hidden sm:h-fit sm:py-0"
                    } transition-all duration-200 sm:bg-transparent bg-slate-900 text-white sm:w-fit w-full sm:flex-row flex-col px-6 sm:px-0`}
                >
                    {navLinks.map((link) => {
                        const isActive = path === link.path;
                        return (
                            <li key={link.path}>
                                <Link
                                    onClick={() => setNavbarOpen(false)}
                                    to={link.path}
                                    className={`text-sm font-medium transition-colors relative py-1 ${
                                        isActive
                                            ? "text-white"
                                            : "text-slate-300 hover:text-white"
                                    }`}
                                >
                                    {link.name}
                                    {isActive && (
                                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 rounded-full" />
                                    )}
                                </Link>
                            </li>
                        );
                    })}

                    <li>
                        <Link
                            onClick={() => setNavbarOpen(false)}
                            to="/cart"
                            className="inline-flex items-center text-slate-300 hover:text-white transition-colors"
                            aria-label="Shopping cart"
                        >
                            <Badge
                                showZero
                                badgeContent={cart?.length || 0}
                                color="primary"
                                overlap="circular"
                            >
                                <FaShoppingCart size={20} />
                            </Badge>
                        </Link>
                    </li>

                    {user && user.id ? (
                        <li>
                            <UserMenu />
                        </li>
                    ) : (
                        <li>
                            <Link
                                onClick={() => setNavbarOpen(false)}
                                to="/login"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-button-gradient text-white text-sm font-semibold rounded-lg shadow-md hover:opacity-95 transition-all"
                            >
                                <FaSignInAlt className="text-sm" />
                                <span>Login</span>
                            </Link>
                        </li>
                    )}
                </ul>

                <button
                    onClick={() => setNavbarOpen(!navbarOpen)}
                    className="sm:hidden flex items-center text-slate-200 hover:text-white"
                    aria-label="Toggle menu"
                >
                    {navbarOpen ? <RxCross2 className="text-2xl" /> : <IoIosMenu className="text-3xl" />}
                </button>
            </div>
        </header>
    );
};

export default Navbar;