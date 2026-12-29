import { useState } from "react";
import { HiOutlineTrash } from "react-icons/hi";
import SetQuantity from "./SetQuantity";
import { useDispatch } from "react-redux";
import {
    decreaseCartQuantity,
    increaseCartQuantity,
    removeFromCart,
} from "../../store/actions";
import toast from "react-hot-toast";
import { formatPrice } from "../../utils/FormatPrice";
import truncateText from "../../utils/truncateText";

const ItemContent = ({
    productId,
    productName,
    image,
    description,
    quantity,
    price,
    discount,
    specialPrice,
    cartId,
}) => {
    const [currentQuantity, setCurrentQuantity] = useState(quantity);
    const dispatch = useDispatch();

    const imageUrl = image?.startsWith("http")
        ? image
        : `${import.meta.env.VITE_BACK_END_URL}/images/${image}`;

    const cartItem = {
        image,
        productName,
        description,
        specialPrice,
        price,
        productId,
        quantity: currentQuantity,
        discount,
        cartId,
    };

    const handleQtyIncrease = (item) => {
        dispatch(increaseCartQuantity(item, toast, currentQuantity, setCurrentQuantity));
    };

    const handleQtyDecrease = (item) => {
        if (currentQuantity > 1) {
            const newQuantity = currentQuantity - 1;
            setCurrentQuantity(newQuantity);
            dispatch(decreaseCartQuantity(item, newQuantity));
        }
    };

    const removeItemFromCart = (item) => {
        dispatch(removeFromCart(item, toast));
    };

    const unitPrice = Number(specialPrice ?? price ?? 0);

    return (
        <div className="grid md:grid-cols-5 grid-cols-1 gap-4 items-center bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-card">
            <div className="md:col-span-2 flex items-center gap-4">
                <img
                    src={imageUrl}
                    alt={productName}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl bg-slate-100 shrink-0"
                />
                <div className="min-w-0 space-y-2">
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900 line-clamp-2">
                        {truncateText(productName, 50)}
                    </h3>
                    <button
                        onClick={() => removeItemFromCart(cartItem)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700 hover:bg-rose-50 px-2.5 py-1 rounded-lg transition-colors"
                    >
                        <HiOutlineTrash size={14} />
                        Remove
                    </button>
                </div>
            </div>

            <div className="flex md:justify-center justify-between text-sm sm:text-base text-slate-600 font-medium">
                <span className="md:hidden text-slate-400">Price</span>
                <span>{formatPrice(unitPrice)}</span>
            </div>

            <div className="flex md:justify-center justify-between items-center">
                <span className="md:hidden text-sm text-slate-400">Quantity</span>
                <SetQuantity
                    quantity={currentQuantity}
                    cardCounter={true}
                    handeQtyIncrease={() => handleQtyIncrease(cartItem)}
                    handleQtyDecrease={() => handleQtyDecrease(cartItem)}
                />
            </div>

            <div className="flex md:justify-center justify-between text-sm sm:text-base text-slate-900 font-bold">
                <span className="md:hidden text-slate-400 font-medium">Total</span>
                <span>{formatPrice(Number(currentQuantity) * unitPrice)}</span>
            </div>
        </div>
    );
};

export default ItemContent;