import { useDispatch, useSelector } from "react-redux";
import HeroBanner from "./HeroBanner";
import { useEffect } from "react";
import { fetchProducts } from "../../store/actions";
import ProductCard from "../shared/ProductCard";
import Loader from "../shared/Loader";
import { Link } from "react-router-dom";
import {
    FaArrowRight,
    FaExclamationTriangle,
    FaHeadset,
    FaLock,
    FaShippingFast,
    FaUndo,
} from "react-icons/fa";

const perks = [
    { icon: FaShippingFast, title: "Fast Delivery", desc: "Free shipping on orders over ₹999" },
    { icon: FaLock, title: "Secure Payment", desc: "Protected by Stripe checkout" },
    { icon: FaUndo, title: "Easy Returns", desc: "Hassle-free 7-day return policy" },
    { icon: FaHeadset, title: "24/7 Support", desc: "Dedicated customer assistance" },
];

const Home = () => {
    const dispatch = useDispatch();
    const { products } = useSelector((state) => state.products);
    const { isLoading, errorMessage } = useSelector((state) => state.errors);

    useEffect(() => {
        dispatch(fetchProducts(""));
    }, [dispatch]);

    return (
        <div className="max-w-7xl mx-auto lg:px-10 sm:px-6 px-4 py-8 space-y-12">
            {/* Hero Section */}
            <HeroBanner />

            {/* Trust Badges */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {perks.map((perk) => (
                    <div
                        key={perk.title}
                        className="bg-white border border-slate-200/80 rounded-2xl p-5 flex items-center gap-4 shadow-card"
                    >
                        <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                            <perk.icon className="text-lg" />
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-slate-900">{perk.title}</h3>
                            <p className="text-xs text-slate-500 mt-0.5">{perk.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Featured Products */}
            <section className="pb-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div>
                        <h2 className="font-montserrat text-2xl sm:text-3xl font-bold text-slate-900">
                            Featured Products
                        </h2>
                        <p className="text-slate-500 text-sm mt-1">
                            Handpicked selection of top-rated items just for you.
                        </p>
                    </div>
                    <Link
                        to="/products"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                    >
                        <span>View All Products</span>
                        <FaArrowRight className="text-xs" />
                    </Link>
                </div>

                {isLoading ? (
                    <Loader />
                ) : errorMessage ? (
                    <div className="flex flex-col justify-center items-center h-[220px] bg-white rounded-2xl border border-slate-200">
                        <FaExclamationTriangle className="text-rose-500 text-3xl mb-2" />
                        <span className="text-slate-700 text-base font-medium">{errorMessage}</span>
                    </div>
                ) : (
                    <div className="grid 2xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
                        {products &&
                            products
                                .slice(0, 8)
                                .map((item) => (
                                    <ProductCard key={item.productId} {...item} />
                                ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Home;