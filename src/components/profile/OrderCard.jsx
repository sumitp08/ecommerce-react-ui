import React from 'react'
import { formatPrice } from '../../utils/FormatPrice'

const statusClass = (status = "") => {
    const s = status.toLowerCase();
    if (s.includes("deliver")) return "bg-emerald-50 text-emerald-700 border border-emerald-200";
    if (s.includes("cancel")) return "bg-rose-50 text-rose-700 border border-rose-200";
    if (s.includes("ship")) return "bg-blue-50 text-blue-700 border border-blue-200";
    if (s.includes("process") || s.includes("pending")) return "bg-amber-50 text-amber-700 border border-amber-200";
    if (s.includes("accept")) return "bg-teal-50 text-teal-700 border border-teal-200";
    return "bg-slate-100 text-slate-700 border border-slate-200";
};

const imageUrl = (image) => {
    if (!image) return "";
    return image.startsWith("http")
        ? image
        : `${import.meta.env.VITE_BACK_END_URL}/images/${image}`;
};

const formatDate = (date) => {
    if (!date) return "-";
    const d = new Date(date);
    return isNaN(d)
        ? date
        : d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
};

const OrderCard = ({ order }) => {
    const items = order?.orderItems || [];
    const payment = order?.payment;

    return (
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-card overflow-hidden">
            <div className="bg-slate-50/80 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80">
                <div className="text-sm text-slate-500">
                    <p className="font-bold text-slate-900">Order #{order?.orderId}</p>
                    <p className="text-xs mt-0.5">Placed on {formatDate(order?.orderDate)}</p>
                </div>

                <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${statusClass(order?.orderStatus)}`}>
                        {order?.orderStatus}
                    </span>
                    <span className="font-bold text-slate-900">
                        {formatPrice(Number(order?.totalAmount || 0))}
                    </span>
                </div>
            </div>

            <div className="divide-y divide-slate-100">
                {items.map((item) => (
                    <div key={item.orderItemId} className="flex items-center gap-4 p-4 sm:p-5">
                        <img
                            src={imageUrl(item?.product?.image)}
                            alt={item?.product?.productName}
                            className="w-16 h-16 object-cover rounded-xl bg-slate-100 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                            <p className="font-semibold text-slate-900 truncate">
                                {item?.product?.productName}
                            </p>
                            <p className="text-sm text-slate-500 mt-0.5">
                                Qty {item?.quantity} × {formatPrice(Number(item?.orderedProductPrice || 0))}
                            </p>
                        </div>
                        <p className="font-semibold text-slate-900">
                            {formatPrice(Number(item?.quantity || 0) * Number(item?.orderedProductPrice || 0))}
                        </p>
                    </div>
                ))}
            </div>

            {payment && (
                <div className="px-5 py-3 bg-slate-50/50 border-t border-slate-100 text-xs text-slate-500">
                    Paid via <span className="font-semibold text-slate-700">{payment.pgName || payment.paymentMethod}</span>
                    {payment.pgStatus ? ` · ${payment.pgStatus}` : ""}
                </div>
            )}
        </div>
    );
};

export default OrderCard;