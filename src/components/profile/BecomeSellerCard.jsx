import React, { useEffect, useState } from "react";
import { FaCheckCircle, FaClock, FaStore, FaTimesCircle } from "react-icons/fa";
import toast from "react-hot-toast";
import api from "../../api/api";
import Spinners from "../shared/Spinners";

const STATUS_BADGE = {
    PENDING: {
        label: "Pending Review",
        icon: FaClock,
        className: "bg-amber-50 text-amber-700 border-amber-200",
    },
    APPROVED: {
        label: "Approved",
        icon: FaCheckCircle,
        className: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    REJECTED: {
        label: "Rejected",
        icon: FaTimesCircle,
        className: "bg-rose-50 text-rose-700 border-rose-200",
    },
};

const BecomeSellerCard = ({ isSeller, isAdmin }) => {
    const [application, setApplication] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        storeName: "",
        businessDescription: "",
    });

    const fetchMyApplication = async () => {
        try {
            setLoading(true);
            const res = await api.get("/seller-applications/me");
            if (res.status === 200 && res.data) {
                setApplication(res.data);
            } else {
                setApplication(null);
            }
        } catch (err) {
            if (err.response?.status !== 204) {
                console.error(err);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!isSeller && !isAdmin) {
            fetchMyApplication();
        } else {
            setLoading(false);
        }
    }, [isSeller, isAdmin]);

    if (isSeller || isAdmin) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.storeName.trim()) {
            toast.error("Store name is required");
            return;
        }
        try {
            setSubmitting(true);
            const { data } = await api.post("/seller-applications", formData);
            setApplication(data);
            setShowForm(false);
            toast.success("Application submitted for admin review!");
        } catch (err) {
            toast.error(err?.response?.data?.message || "Failed to submit application");
        } finally {
            setSubmitting(false);
        }
    };

    const badge = application ? STATUS_BADGE[application.status] : null;
    const BadgeIcon = badge?.icon;

    return (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <FaStore className="text-lg" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">
                            Become a Seller
                        </h2>
                        <p className="text-sm text-slate-500 mt-0.5">
                            List your products on E-Shop and manage orders from your own Seller Panel.
                        </p>
                    </div>
                </div>

                {!loading && badge && (
                    <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border shrink-0 ${badge.className}`}
                    >
                        <BadgeIcon />
                        {badge.label}
                    </span>
                )}
            </div>

            {loading ? (
                <div className="mt-4 text-sm text-slate-400">Checking application status...</div>
            ) : application && !showForm ? (
                <div className="mt-5 bg-slate-50 border border-slate-200/70 rounded-xl p-4 space-y-2 text-sm">
                    <p className="text-slate-800">
                        <span className="font-semibold">Store Name:</span> {application.storeName}
                    </p>
                    {application.businessDescription && (
                        <p className="text-slate-600">
                            <span className="font-semibold text-slate-800">Description:</span>{" "}
                            {application.businessDescription}
                        </p>
                    )}
                    {application.status === "REJECTED" && (
                        <div className="pt-2 space-y-2">
                            {application.adminNote && (
                                <p className="text-rose-700 bg-rose-50 border border-rose-100 rounded-lg px-3 py-2">
                                    <span className="font-semibold">Admin Note:</span>{" "}
                                    {application.adminNote}
                                </p>
                            )}
                            <button
                                onClick={() => setShowForm(true)}
                                className="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                            >
                                Re-apply with updated details
                            </button>
                        </div>
                    )}
                    {application.status === "APPROVED" && (
                        <p className="text-emerald-700 font-medium pt-1">
                            Your seller account is approved! Please log out and log back in to access the Seller Panel.
                        </p>
                    )}
                </div>
            ) : showForm ? (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">
                            Store Name
                        </label>
                        <input
                            type="text"
                            required
                            minLength={3}
                            maxLength={60}
                            value={formData.storeName}
                            onChange={(e) =>
                                setFormData({ ...formData, storeName: e.target.value })
                            }
                            placeholder="e.g., TechWorld Electronics"
                            className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">
                            Business Description
                        </label>
                        <textarea
                            rows={3}
                            maxLength={500}
                            value={formData.businessDescription}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    businessDescription: e.target.value,
                                })
                            }
                            placeholder="Briefly describe the products you plan to sell..."
                            className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            disabled={submitting}
                            type="submit"
                            className="bg-button-gradient text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md hover:opacity-95 transition-all inline-flex items-center gap-2 disabled:opacity-70"
                        >
                            {submitting ? (
                                <>
                                    <Spinners /> Submitting...
                                </>
                            ) : (
                                "Submit Application"
                            )}
                        </button>
                        <button
                            type="button"
                            disabled={submitting}
                            onClick={() => setShowForm(false)}
                            className="text-sm font-semibold text-slate-600 hover:text-slate-900 px-4 py-2.5"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            ) : (
                <div className="mt-5">
                    <button
                        onClick={() => setShowForm(true)}
                        className="bg-button-gradient text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md hover:opacity-95 transition-all"
                    >
                        Apply to Become a Seller
                    </button>
                </div>
            )}
        </div>
    );
};

export default BecomeSellerCard;