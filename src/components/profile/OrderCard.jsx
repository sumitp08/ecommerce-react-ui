import React from 'react'
import { formatPrice } from '../../utils/formatPrice'

const statusClass = (status = "") => {
    const s = status.toLowerCase();
    if (s.includes("deliver")) return "bg-green-100 text-green-700";
    if (s.includes("cancel")) return "bg-red-100 text-red-700";
    if (s.includes("ship")) return "bg-blue-100 text-blue-700";
    if (s.includes("process") || s.includes("pending")) return "bg-amber-100 text-amber-700";
    if (s.includes("accept")) return "bg-teal-100 text-teal-700";
    return "bg-slate-100 text-slate-700";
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
    return isNaN(d) ? date : d.toLocaleDateString(undefined, {
        year: "numeric", month: "short", day: "numeric",
    });
};

const OrderCard = ({ order }) => {
    const items = order?.orderItems || [];
    const payment = order?.payment;

  return (
    <div className='border rounded-lg shadow-sm overflow-hidden'>
        {/* Header */}
        <div className='bg-slate-50 px-4 py-3 flex flex-wrap items-center justify-between gap-2 border-b'>
            <div className='text-sm text-slate-600'>
                <p className='font-semibold text-slate-800'>Order #{order?.orderId}</p>
                <p>Placed on {formatDate(order?.orderDate)}</p>
            </div>

            <div className='flex items-center gap-4'>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusClass(order?.orderStatus)}`}>
                    {order?.orderStatus}
                </span>
                <span className='font-bold text-slate-800'>
                    {formatPrice(Number(order?.totalAmount || 0))}
                </span>
            </div>
        </div>

        {/* Items */}
        <div className='divide-y'>
            {items.map((item) => (
                <div key={item.orderItemId} className='flex items-center gap-4 p-4'>
                    <img
                        src={imageUrl(item?.product?.image)}
                        alt={item?.product?.productName}
                        className='w-16 h-16 object-cover rounded-md bg-slate-100' />

                    <div className='flex-1 min-w-0'>
                        <p className='font-semibold text-slate-700 truncate'>
                            {item?.product?.productName}
                        </p>
                        <p className='text-sm text-slate-500'>
                            Qty {item?.quantity} × {formatPrice(Number(item?.orderedProductPrice || 0))}
                        </p>
                    </div>

                    <p className='font-semibold text-slate-700'>
                        {formatPrice(Number(item?.quantity || 0) * Number(item?.orderedProductPrice || 0))}
                    </p>
                </div>
            ))}
        </div>

        {/* Payment */}
        {payment && (
            <div className='px-4 py-2 border-t text-sm text-slate-500'>
                Paid via {payment.pgName || payment.paymentMethod}
                {payment.pgStatus ? ` (${payment.pgStatus})` : ""}
            </div>
        )}
    </div>
  )
}

export default OrderCard
