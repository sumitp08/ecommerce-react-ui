import React from 'react'
import { formatPrice } from '../../utils/FormatPrice'

const OrderSummary = ({ totalPrice, cart, address, paymentMethod }) => {
    const getImageUrl = (image) => {
        if (!image) return "";
        return image.startsWith("http")
            ? image
            : `${import.meta.env.VITE_BACK_END_URL}/images/${image}`;
    };

    return (
        <div className="max-w-6xl mx-auto px-4 mb-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 space-y-5">
                    <div className="bg-white p-6 border border-slate-200 rounded-2xl shadow-card">
                        <h2 className="text-lg font-bold text-slate-900 mb-3">Shipping Address</h2>
                        <div className="text-sm text-slate-600 space-y-1">
                            <p className="font-semibold text-slate-800">{address?.buildingName}</p>
                            <p>{address?.street}</p>
                            <p>{address?.city}, {address?.state} - {address?.pincode}</p>
                            <p>{address?.country}</p>
                        </div>
                    </div>

                    <div className="bg-white p-6 border border-slate-200 rounded-2xl shadow-card">
                        <h2 className="text-lg font-bold text-slate-900 mb-2">Payment Method</h2>
                        <p className="text-sm text-slate-600">
                            Selected: <span className="font-semibold text-slate-900">{paymentMethod}</span>
                        </p>
                    </div>

                    <div className="bg-white p-6 border border-slate-200 rounded-2xl shadow-card">
                        <h2 className="text-lg font-bold text-slate-900 mb-4">Order Items</h2>
                        <div className="divide-y divide-slate-100">
                            {cart?.map((item) => {
                                const unitPrice = Number(item?.specialPrice ?? item?.price ?? 0);
                                return (
                                    <div key={item?.productId} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                                        <img
                                            src={getImageUrl(item?.image)}
                                            alt={item?.productName}
                                            className="w-16 h-16 object-cover rounded-xl bg-slate-100 shrink-0"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <p className="font-semibold text-slate-800 truncate">{item?.productName}</p>
                                            <p className="text-sm text-slate-500">
                                                Qty {item?.quantity} × {formatPrice(unitPrice)}
                                            </p>
                                        </div>
                                        <p className="font-semibold text-slate-900">
                                            {formatPrice(Number(item?.quantity || 0) * unitPrice)}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-4">
                    <div className="bg-white border border-slate-200 rounded-2xl shadow-card p-6 space-y-4 sticky top-24">
                        <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
                        <div className="space-y-3 text-sm text-slate-600">
                            <div className="flex justify-between">
                                <span>Products</span>
                                <span className="font-medium text-slate-900">{formatPrice(Number(totalPrice || 0))}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Tax (0%)</span>
                                <span className="font-medium text-slate-900">{formatPrice(0)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span className="font-medium text-emerald-600">Free</span>
                            </div>
                            <div className="border-t border-slate-200 pt-3 flex justify-between text-base font-bold text-slate-900">
                                <span>Total</span>
                                <span>{formatPrice(Number(totalPrice || 0))}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderSummary;