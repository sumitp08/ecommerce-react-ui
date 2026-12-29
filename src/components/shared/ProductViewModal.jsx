import {
    Dialog,
    DialogBackdrop,
    DialogPanel,
    DialogTitle,
} from '@headlessui/react';
import { Divider } from '@mui/material';
import Status from './Status';
import { MdClose, MdDone } from 'react-icons/md';
import { formatPrice } from '../../utils/FormatPrice';

function ProductViewModal({ open, setOpen, product, isAvailable }) {
    const {
        productName,
        image,
        description,
        price,
        discount,
        specialPrice,
        quantity,
    } = product || {};

    const inStock = isAvailable !== undefined
        ? isAvailable
        : Number(quantity) > 0;

    return (
        <Dialog
            open={open}
            as="div"
            className="relative z-[100]"
            onClose={() => setOpen(false)}
        >
            <DialogBackdrop
                transition
                className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-xs transition-opacity"
            />

            <div className="fixed inset-0 z-[101] w-screen overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-4">
                    <DialogPanel
                        transition
                        className="relative transform overflow-hidden rounded-2xl bg-white shadow-2xl transition-all md:max-w-[600px] w-full"
                    >
                        {image && (
                            <div className="relative flex justify-center aspect-[16/10] bg-slate-100">
                                <img
                                    src={image}
                                    alt={productName}
                                    className="h-full w-full object-cover"
                                />
                                {discount > 0 && (
                                    <span className="absolute top-4 left-4 bg-rose-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                                        {Math.round(discount)}% OFF
                                    </span>
                                )}
                                <button
                                    onClick={() => setOpen(false)}
                                    type="button"
                                    aria-label="Close modal"
                                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-700 flex items-center justify-center shadow-md transition-colors"
                                >
                                    <MdClose size={20} />
                                </button>
                            </div>
                        )}

                        <div className="px-6 pt-6 pb-4">
                            <DialogTitle
                                as="h1"
                                className="font-montserrat lg:text-2xl text-xl font-bold text-slate-900 mb-3"
                            >
                                {productName}
                            </DialogTitle>

                            <div className="space-y-4 text-slate-700">
                                <div className="flex items-center justify-between gap-2">
                                    {specialPrice && Number(specialPrice) < Number(price) ? (
                                        <div className="flex items-baseline gap-2.5">
                                            <span className="text-2xl font-bold text-slate-900">
                                                {formatPrice(Number(specialPrice))}
                                            </span>
                                            <span className="text-sm text-slate-400 line-through">
                                                {formatPrice(Number(price))}
                                            </span>
                                        </div>
                                    ) : (
                                        <span className="text-2xl font-bold text-slate-900">
                                            {formatPrice(Number(price))}
                                        </span>
                                    )}

                                    {isAvailable ? (
                                        <Status
                                            text="In Stock"
                                            icon={MdDone}
                                            bg="bg-emerald-100"
                                            color="text-emerald-800"
                                        />
                                    ) : (
                                        <Status
                                            text="Out of Stock"
                                            icon={MdClose}
                                            bg="bg-rose-100"
                                            color="text-rose-700"
                                        />
                                    )}
                                </div>

                                <Divider />

                                <p className="text-sm leading-relaxed text-slate-600">
                                    {description}
                                </p>
                            </div>
                        </div>

                        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
                            <button
                                onClick={() => setOpen(false)}
                                type="button"
                                className="px-5 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-xl transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
}

export default ProductViewModal;