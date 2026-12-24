import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import ProductViewModal from "./ProductViewModal";
import truncateText from "../../utils/truncateText";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/actions";
import toast from "react-hot-toast";
import { formatPrice } from "../../utils/FormatPrice";

const ProductCard = ({
    productId,
    productName,
    image,
    description,
    quantity,
    price,
    discount,
    specialPrice,
    about = false,
}) => {
    const [openProductViewModal, setOpenProductViewModal] = useState(false);
    const [selectedViewProduct, setSelectedViewProduct] = useState("");
    const isAvailable = quantity && Number(quantity) > 0;
    const dispatch = useDispatch();

    const handleProductView = (product) => {
        if (!about) {
            setSelectedViewProduct(product);
            setOpenProductViewModal(true);
        }
    };

    const addToCartHandler = (cartItems) => {
        dispatch(addToCart(cartItems, 1, toast));
    };

    const productData = {
        id: productId,
        productName,
        image,
        description,
        quantity,
        price,
        discount,
        specialPrice,
    };

    return (
        <div className="group bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col">
            <div
                onClick={() => handleProductView(productData)}
                className="relative w-full overflow-hidden aspect-[4/3] bg-slate-100 cursor-pointer"
            >
                <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src={image}
                    alt={productName}
                />
                {discount > 0 && (
                    <span className="absolute top-3 left-3 bg-rose-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
                        {Math.round(discount)}% OFF
                    </span>
                )}
                {!about && !isAvailable && (
                    <span className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">
                        Out of Stock
                    </span>
                )}
            </div>

            <div className="p-5 flex flex-col flex-1">
                <h2
                    onClick={() => handleProductView(productData)}
                    className="text-base font-semibold text-slate-900 mb-1.5 cursor-pointer group-hover:text-blue-600 transition-colors line-clamp-1"
                >
                    {truncateText(productName, 45)}
                </h2>

                <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2 flex-1">
                    {truncateText(description, 75)}
                </p>

                {!about && (
                    <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                        <div className="flex flex-col">
                            {specialPrice && Number(specialPrice) < Number(price) ? (
                                <>
                                    <span className="text-xs text-slate-400 line-through">
                                        {formatPrice(Number(price))}
                                    </span>
                                    <span className="text-lg font-bold text-slate-900">
                                        {formatPrice(Number(specialPrice))}
                                    </span>
                                </>
                            ) : (
                                <span className="text-lg font-bold text-slate-900">
                                    {formatPrice(Number(price))}
                                </span>
                            )}
                        </div>

                        <button
                            disabled={!isAvailable}
                            onClick={() =>
                                addToCartHandler({
                                    image,
                                    productName,
                                    description,
                                    specialPrice,
                                    price,
                                    productId,
                                    quantity,
                                    discount,
                                })
                            }
                            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                                isAvailable
                                    ? "bg-slate-900 text-white hover:bg-blue-600 active:scale-95 shadow-sm"
                                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                            }`}
                        >
                            <FaShoppingCart className="text-xs" />
                            <span>{isAvailable ? "Add" : "Sold Out"}</span>
                        </button>
                    </div>
                )}
            </div>

            <ProductViewModal
                open={openProductViewModal}
                setOpen={setOpenProductViewModal}
                product={selectedViewProduct}
                isAvailable={isAvailable}
            />
        </div>
    );
};

export default ProductCard;