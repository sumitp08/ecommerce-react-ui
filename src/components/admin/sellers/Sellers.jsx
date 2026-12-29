import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdPersonAdd } from "react-icons/md";

import SellerTable from "./SellerTable";
import SellerRequests from "./SellerRequests";
import ErrorPage from "../../shared/ErrorPage";
import Loader from "../../shared/Loader";
import Modal from "../../shared/Modal";
import AddSellerForm from "./AddSellerForm";
import useSellerFilter from "./useSellerFilter";
import { getAllSellersDashboard } from "../../../store/actions";

const Sellers = () => {
    const dispatch = useDispatch();
    const [openModal, setOpenModal] = useState(false);
    const [activeTab, setActiveTab] = useState("sellers");
    const { sellers, pagination } = useSelector((state) => state.seller);
    const { isLoading, errorMessage } = useSelector((state) => state.errors);

    useSellerFilter();

    const emptySellers = !sellers || sellers?.length === 0;

    if (errorMessage) {
        return <ErrorPage message={errorMessage} />;
    }

    return (
        <div className="space-y-6">
            <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="inline-flex bg-slate-100 p-1 rounded-xl w-fit">
                    <button
                        onClick={() => setActiveTab("sellers")}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                            activeTab === "sellers"
                                ? "bg-white text-slate-900 shadow-xs"
                                : "text-slate-600 hover:text-slate-900"
                        }`}
                    >
                        All Sellers
                    </button>
                    <button
                        onClick={() => setActiveTab("requests")}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                            activeTab === "requests"
                                ? "bg-white text-slate-900 shadow-xs"
                                : "text-slate-600 hover:text-slate-900"
                        }`}
                    >
                        Pending Requests
                    </button>
                </div>

                <button
                    onClick={() => setOpenModal(true)}
                    className="bg-button-gradient hover:opacity-95 text-white font-semibold py-2.5 px-4 flex items-center gap-2 rounded-xl shadow-md transition-all w-fit text-sm"
                >
                    <MdPersonAdd className="text-lg" />
                    Add Seller
                </button>
            </div>

            {activeTab === "requests" ? (
                <SellerRequests
                    onApproved={() => dispatch(getAllSellersDashboard("pageNumber=0"))}
                />
            ) : isLoading ? (
                <Loader />
            ) : emptySellers ? (
                <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center shadow-card">
                    <h2 className="text-lg font-bold text-slate-900">
                        No Sellers Created Yet
                    </h2>
                </div>
            ) : (
                <SellerTable sellers={sellers} pagination={pagination} />
            )}

            <Modal open={openModal} setOpen={setOpenModal} title="Add New Seller">
                <AddSellerForm setOpen={setOpenModal} />
            </Modal>
        </div>
    );
};

export default Sellers;