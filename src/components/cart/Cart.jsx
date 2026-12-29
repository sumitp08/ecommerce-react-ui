import { MdArrowBack, MdShoppingCart } from "react-icons/md";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ItemContent from "./ItemContent";
import CartEmpty from "./CartEmpty";
import { formatPrice } from "../../utils/FormatPrice";

const Cart = () => {
    const { cart } = useSelector((state) => state.carts);

    const totalPrice = cart?.reduce(
        (acc, cur) => acc + Number(cur?.specialPrice ?? cur?.price ?? 0) * Number(cur?.quantity ?? 0),
        0
    );

    if (!cart || cart.length === 0) return <CartEmpty />;

    return (
        <div className="max-w-7xl mx-auto lg:px-10 sm:px-6 px-4 py-10">
            <div className="flex flex-col items-center text-center mb-10">
                <h1 className="font-montserrat text-3xl font-bold text-slate-900 flex items-center gap-3">
                    <MdShoppingCart size={32} className="text-blue-600" />
                    Your Cart
                </h1>
                <p className="text-slate-500 text-sm mt-1">
                    Review your selected items before checkout
                </p>
            </div>

            <div className="hidden md:grid grid-cols-5 gap-4 px-5 pb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <div className="col-span-2">Product</div>
                <div className="text-center">Price</div>
                <div className="text-center">Quantity</div>
                <div className="text-center">Total</div>
            </div>

            <div className="space-y-4">
                {cart.map((item) => (
                    <ItemContent key={item.productId} {...item} />
                ))}
            </div>

            <div className="mt-8 flex justify-end">
                <div className="w-full sm:w-[360px] bg-white border border-slate-200/80 rounded-2xl p-6 shadow-card space-y-4">
                    <div className="flex justify-between text-base font-bold text-slate-900">
                        <span>Subtotal</span>
                        <span>{formatPrice(totalPrice)}</span>
                    </div>
                    <p className="text-xs text-slate-500">
                        Taxes and shipping are calculated at checkout.
                    </p>
                    <Link
                        to="/checkout"
                        className="w-full bg-button-gradient text-white font-semibold py-3 rounded-xl shadow-md hover:opacity-95 transition-all flex items-center justify-center gap-2"
                    >
                        <MdShoppingCart size={18} />
                        Proceed to Checkout
                    </Link>
                    <Link
                        to="/products"
                        className="flex items-center justify-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors pt-1"
                    >
                        <MdArrowBack />
                        <span>Continue Shopping</span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Cart;