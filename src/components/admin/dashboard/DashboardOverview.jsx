import React from 'react'
import { formatRevenue } from '../../../utils/FormatPrice';

const DashboardOverview = ({ title, amount, Icon, revenue = false }) => {
    const convertedAmount = revenue ? Number(amount || 0).toFixed(2) : (amount ?? 0);

    return (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-card flex items-center justify-between gap-4">
            <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {title}
                </p>
                <h2 className="font-montserrat text-2xl sm:text-3xl font-bold text-slate-900">
                    {revenue ? "₹" : ""}
                    {revenue ? formatRevenue(convertedAmount) : convertedAmount}
                </h2>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Icon className="text-xl" />
            </div>
        </div>
    );
};

export default DashboardOverview;