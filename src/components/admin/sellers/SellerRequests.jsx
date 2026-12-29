import React, { useEffect, useState } from "react";
import { FaCheck, FaClock, FaTimes } from "react-icons/fa";
import toast from "react-hot-toast";
import api from "../../../api/api";
import Loader from "../../shared/Loader";

const SellerRequests = ({ onApproved }) => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionId, setActionId] = useState(null);

    const fetchRequests = async () => {
        try {
            setLoading(true);
            const { data } = await api.get("/admin/seller-applications?status=PENDING");
            setRequests(data || []);
        } catch (err) {
            toast.error(err?.response?.data?.message || "Failed to load pending requests");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleApprove = async (id) => {
        try {
            setActionId(id);
            await api.put(`/admin/seller-applications/${id}/approve`);
            toast.success("Seller approved and ROLE_SELLER granted!");
            setRequests((prev) => prev.filter((item) => item.id !== id));
            if (onApproved) onApproved();
        } catch (err) {
            toast.error(err?.response?.data?.message || "Failed to approve request");
        } finally {
            setActionId(null);
        }
    };

    const handleReject = async (id) => {
        const note = window.prompt("Optional rejection reason for the applicant:") || "";
        try {
            setActionId(id);
            await api.put(`/admin/seller-applications/${id}/reject`, {
                adminNote: note,
            });
            toast.success("Application rejected");
            setRequests((prev) => prev.filter((item) => item.id !== id));
        } catch (err) {
            toast.error(err?.response?.data?.message || "Failed to reject request");
        } finally {
            setActionId(null);
        }
    };

    if (loading) return <Loader />;

    if (requests.length === 0) {
        return (
            <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center shadow-card">
                <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                    <FaClock className="text-xl" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">No Pending Requests</h2>
                <p className="text-sm text-slate-500 mt-1">
                    New seller applications will appear here for your review.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {requests.map((req) => (
                <div
                    key={req.id}
                    className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-card flex flex-col justify-between gap-4"
                >
                    <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                            <div>
                                <h3 className="text-base font-bold text-slate-900">
                                    {req.storeName}
                                </h3>
                                <p className="text-xs text-slate-500">
                                    {req.username} · {req.email}
                                </p>
                            </div>
                            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                                PENDING
                            </span>
                        </div>

                        {req.businessDescription && (
                            <p className="text-sm text-slate-600 leading-relaxed pt-1">
                                {req.businessDescription}
                            </p>
                        )}
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                        <button
                            disabled={actionId === req.id}
                            onClick={() => handleApprove(req.id)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold py-2 rounded-xl transition-colors disabled:opacity-60"
                        >
                            <FaCheck className="text-xs" />
                            Approve
                        </button>
                        <button
                            disabled={actionId === req.id}
                            onClick={() => handleReject(req.id)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 text-sm font-semibold py-2 rounded-xl transition-colors disabled:opacity-60"
                        >
                            <FaTimes className="text-xs" />
                            Reject
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default SellerRequests;