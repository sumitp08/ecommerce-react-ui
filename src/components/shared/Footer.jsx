import { FaGithub, FaLinkedin, FaStore } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-16">
            <div className="max-w-7xl mx-auto lg:px-10 sm:px-6 px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                <div className="space-y-4">
                    <Link to="/" className="flex items-center gap-2.5 text-xl font-bold text-white">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                            <FaStore className="text-sm text-white" />
                        </div>
                        <span className="font-montserrat">E-Shop</span>
                    </Link>
                    <p className="text-sm text-slate-400 leading-relaxed">
                        A full-stack e-commerce platform built with Spring Boot, PostgreSQL, React, Redux, and Stripe.
                    </p>
                </div>

                <div>
                    <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                        Shop
                    </h3>
                    <ul className="space-y-2.5 text-sm">
                        <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                        <li><Link to="/products" className="hover:text-white transition-colors">All Products</Link></li>
                        <li><Link to="/cart" className="hover:text-white transition-colors">Shopping Cart</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                        Company
                    </h3>
                    <ul className="space-y-2.5 text-sm">
                        <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                        <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                        <li><Link to="/profile" className="hover:text-white transition-colors">My Account</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                        Connect
                    </h3>
                    <div className="flex items-center gap-3">
                        <a
                            href="https://github.com/sumitp08"
                            target="_blank"
                            rel="noreferrer"
                            className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                            aria-label="GitHub"
                        >
                            <FaGithub size={18} />
                        </a>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noreferrer"
                            className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin size={18} />
                        </a>
                    </div>
                </div>
            </div>

            <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">
                © {new Date().getFullYear()} E-Shop. Built by Sumit Pawar.
            </div>
        </footer>
    );
};

export default Footer;