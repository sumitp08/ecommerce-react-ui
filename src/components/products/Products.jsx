import { FaBoxOpen, FaExclamationTriangle } from "react-icons/fa";
import ProductCard from "../shared/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchCategories } from "../../store/actions";
import Filter from "./Filter";
import useProductFilter from "../../hooks/useProductFilter";
import Loader from "../shared/Loader";
import Paginations from "../shared/Paginations";

const Products = () => {
    const { isLoading, errorMessage } = useSelector((state) => state.errors);
    const { products, categories, pagination } = useSelector((state) => state.products);
    const dispatch = useDispatch();
    useProductFilter();

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    return (
        <div className="max-w-7xl mx-auto lg:px-10 sm:px-6 px-4 py-10 space-y-8">
            <div>
                <h1 className="font-montserrat text-2xl sm:text-3xl font-bold text-slate-900">
                    All Products
                </h1>
                <p className="text-slate-500 text-sm mt-1">
                    Browse our full catalog, filter by category, or search by keyword.
                </p>
            </div>

            <Filter categories={categories || []} />

            {isLoading ? (
                <Loader />
            ) : errorMessage ? (
                <div className="flex flex-col justify-center items-center h-[240px] bg-white rounded-2xl border border-slate-200 shadow-card">
                    <FaExclamationTriangle className="text-rose-500 text-3xl mb-2" />
                    <span className="text-slate-700 text-base font-medium">{errorMessage}</span>
                </div>
            ) : !products || products.length === 0 ? (
                <div className="flex flex-col justify-center items-center h-[260px] bg-white rounded-2xl border border-slate-200 shadow-card text-center px-4">
                    <FaBoxOpen className="text-slate-300 text-5xl mb-3" />
                    <h2 className="text-lg font-bold text-slate-900">No products found</h2>
                    <p className="text-sm text-slate-500 mt-1">
                        Try adjusting your search or clearing the active filters.
                    </p>
                </div>
            ) : (
                <div className="space-y-10">
                    <div className="grid 2xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
                        {products.map((item) => (
                            <ProductCard key={item.productId} {...item} />
                        ))}
                    </div>
                    <div className="flex justify-center pt-2">
                        <Paginations
                            numberOfPage={pagination?.totalPages}
                            totalProducts={pagination?.totalElements}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Products;