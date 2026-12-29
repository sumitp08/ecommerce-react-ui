import React, { useEffect } from 'react'
import DashboardOverview from './DashboardOverview'
import { FaBoxOpen, FaRupeeSign, FaShoppingCart } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { analyticsAction } from '../../../store/actions';
import Loader from '../../shared/Loader';
import ErrorPage from '../../shared/ErrorPage';

const Dashboard = () => {
    const dispatch = useDispatch();
    const { isLoading, errorMessage } = useSelector((state) => state.errors);
    const {
        analytics: { productCount, totalRevenue, totalOrders },
    } = useSelector((state) => state.admin);

    useEffect(() => {
        dispatch(analyticsAction());
    }, [dispatch]);

    if (isLoading) return <Loader />;
    if (errorMessage) return <ErrorPage message={errorMessage} />;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="font-montserrat text-2xl font-bold text-slate-900">
                    Dashboard Overview
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                    Track your store&apos;s products, orders, and revenue at a glance.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <DashboardOverview
                    title="Total Products"
                    amount={productCount}
                    Icon={FaBoxOpen}
                />
                <DashboardOverview
                    title="Total Orders"
                    amount={totalOrders}
                    Icon={FaShoppingCart}
                />
                <DashboardOverview
                    title="Total Revenue"
                    amount={totalRevenue}
                    Icon={FaRupeeSign}
                    revenue
                />
            </div>
        </div>
    );
};

export default Dashboard;