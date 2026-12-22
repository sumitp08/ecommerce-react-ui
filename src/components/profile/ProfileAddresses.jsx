import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { FaAddressBook, FaEdit, FaTrash } from 'react-icons/fa'
import { getUserAddresses, deleteUserAddress } from '../../store/actions'
import Skeleton from '../shared/Skeleton'
import AddressInfoModal from '../checkout/AddressInfoModel'
import AddAddressForm from '../checkout/addAddressForm'
import { DeleteModal } from '../checkout/DeleteModal'


const ProfileAddresses = () => {
    const dispatch = useDispatch();
    const { address } = useSelector((state) => state.auth);
    const { isLoading, btnLoader } = useSelector((state) => state.errors);

    const [openAddressModal, setOpenAddressModal] = useState(false);
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [selectedAddress, setSelectedAddress] = useState("");

    useEffect(() => {
        dispatch(getUserAddresses());
    }, [dispatch]);

    const addresses = address || [];

    const addHandler = () => {
        setSelectedAddress("");
        setOpenAddressModal(true);
    };

    const editHandler = (item) => {
        setSelectedAddress(item);
        setOpenAddressModal(true);
    };

    const deleteClickHandler = (item) => {
        setSelectedAddress(item);
        setOpenDeleteModal(true);
    };

    const deleteHandler = () => {
        dispatch(deleteUserAddress(
            toast,
            selectedAddress?.addressId,
            setOpenDeleteModal
        ));
    };

  return (
    <div>
        <div className='flex items-center justify-between mb-4'>
            <h2 className='text-xl font-bold text-slate-800'>Saved Addresses</h2>
            <button
                onClick={addHandler}
                className='px-4 py-2 bg-blue-600 text-white font-medium rounded-sm hover:bg-blue-700 transition-all'>
                    Add Address
            </button>
        </div>

        {isLoading ? (
            <Skeleton />
        ) : addresses.length === 0 ? (
            <div className='flex flex-col items-center justify-center text-gray-600 py-10 border rounded-lg'>
                <FaAddressBook size={40} className='mb-3' />
                <p className='font-semibold'>No address added yet</p>
            </div>
        ) : (
            <div className='grid sm:grid-cols-2 gap-4'>
                {addresses.map((item) => (
                    <div
                        key={item.addressId}
                        className='relative border rounded-md p-4 bg-white space-y-1 text-slate-700'>
                            <p className='font-semibold'>{item.buildingName}</p>
                            <p>{item.street}</p>
                            <p>{item.city}, {item.state}</p>
                            <p>{item.pincode}</p>
                            <p>{item.country}</p>

                            <div className='flex gap-3 absolute top-4 right-4'>
                                <button onClick={() => editHandler(item)} aria-label='Edit address'>
                                    <FaEdit size={18} className='text-teal-700' />
                                </button>
                                <button onClick={() => deleteClickHandler(item)} aria-label='Delete address'>
                                    <FaTrash size={17} className='text-rose-600' />
                                </button>
                            </div>
                    </div>
                ))}
            </div>
        )}

        <AddressInfoModal
            open={openAddressModal}
            setOpen={setOpenAddressModal}>
                <AddAddressForm
                    address={selectedAddress}
                    setOpenAddressModal={setOpenAddressModal} />
        </AddressInfoModal>

        <DeleteModal
            open={openDeleteModal}
            loader={btnLoader}
            setOpen={setOpenDeleteModal}
            title="Delete Address"
            onDeleteHandler={deleteHandler}
        />
    </div>
  )
}

export default ProfileAddresses
