import { MdArrowBack, MdShoppingCart } from "react-icons/md";
import { Link } from "react-router-dom";

const CartEmpty = () => {
    return (
        <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 text-center">
            <div className="w-20 h-20 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-5">
                <MdShoppingCart size={40} />
            </div>
            <h1 className="font-montserrat text-2xl sm:text-3xl font-bold text-slate-900">
                Your cart is empty
            </h1>
            <p className="text-slate-500 mt-2 max-w-sm">
                Looks like you haven&apos;t added anything yet. Explore our products to get started.
            </p>
            <Link
                to="/products"
                className="mt-6 inline-flex items-center gap-2 bg-button-gradient text-white font-semibold px-6 py-2.5 rounded-xl shadow-md hover:opacity-95 transition-all"
            >
                <MdArrowBack size={18} />
                <span>Start Shopping</span>
            </Link>
        </div>
    );
};

export default CartEmpty;