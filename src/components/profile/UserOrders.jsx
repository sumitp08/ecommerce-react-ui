import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useSearchParams } from 'react-router-dom'
import { FaShoppingBag } from 'react-icons/fa'
import { getUserOrders } from '../../store/actions'
import Loader from '../shared/Loader'
import ErrorPage from '../shared/ErrorPage'
import Paginations from '../shared/Paginations'
import OrderCard from './OrderCard'

const UserOrders = () => {
    const dispatch = useDispatch();
    const [searchParams] = useSearchParams();
    const { userOrders, userOrdersPagination } = useSelector((state) => state.order);
    const { isLoading, errorMessage } = useSelector((state) => state.errors);

    const currentPage = searchParams.get("page")
        ? Number(searchParams.get("page"))
        : 1;

    useEffect(() => {
        const params = new URLSearchParams();
        params.set("pageNumber", currentPage - 1);
        dispatch(getUserOrders(params.toString()));
    }, [dispatch, currentPage]);

    if (isLoading) {
        return <Loader text="Loading your orders..." />
    }

    if (errorMessage) {
        return <ErrorPage message={errorMessage} />
    }

    const noOrders = !userOrders || userOrders.length === 0;

  return (
    <div>
        <h1 className='text-slate-800 text-3xl font-bold pb-6'>My Orders</h1>

        {noOrders ? (
            <div className='flex flex-col items-center justify-center text-gray-600 py-10'>
                <FaShoppingBag size={50} className='mb-3' />
                <h2 className='text-2xl font-semibold'>No Orders Placed Yet</h2>
                <Link
                    to='/products'
                    className='mt-4 px-4 py-2 bg-blue-600 text-white font-medium rounded-sm hover:bg-blue-700 transition-all'>
                        Start Shopping
                </Link>
            </div>
        ) : (
            <>
                <div className='space-y-6'>
                    {userOrders.map((order) => (
                        <OrderCard key={order.orderId} order={order} />
                    ))}
                </div>

                {userOrdersPagination?.totalPages > 1 && (
                    <div className='flex justify-center pt-8'>
                        <Paginations
                            numberOfPage={userOrdersPagination?.totalPages}
                            totalProducts={userOrdersPagination?.totalElements} />
                    </div>
                )}
            </>
        )}
    </div>
  )
}

export default UserOrders
