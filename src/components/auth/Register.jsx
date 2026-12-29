import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FaUserPlus } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import InputField from "../shared/InputField";
import { useDispatch } from "react-redux";
import { registerNewUser } from "../../store/actions";
import toast from "react-hot-toast";
import Spinners from "../shared/Spinners";

const Register = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [loader, setLoader] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        mode: "onTouched",
    });

    const registerHandler = async (data) => {
        dispatch(registerNewUser(data, toast, reset, navigate, setLoader));
    };

    return (
        <div className="min-h-[calc(100vh-72px)] flex justify-center items-center px-4 py-12 bg-slate-50">
            <form
                onSubmit={handleSubmit(registerHandler)}
                className="w-full max-w-[440px] bg-white border border-slate-200/80 shadow-custom py-8 sm:px-8 px-6 rounded-2xl"
            >
                <div className="flex flex-col items-center text-center space-y-2 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-1">
                        <FaUserPlus className="text-xl" />
                    </div>
                    <h1 className="text-slate-900 font-montserrat text-2xl font-bold">
                        Create Account
                    </h1>
                    <p className="text-sm text-slate-500">
                        Join E-Shop for a faster, smoother checkout
                    </p>
                </div>

                <div className="flex flex-col gap-4">
                    <InputField
                        label="Username"
                        required
                        id="username"
                        type="text"
                        message="*Username is required"
                        placeholder="Choose a username"
                        register={register}
                        errors={errors}
                    />

                    <InputField
                        label="Email"
                        required
                        id="email"
                        type="email"
                        message="*Email is required"
                        placeholder="Enter your email"
                        register={register}
                        errors={errors}
                    />

                    <InputField
                        label="Password"
                        required
                        id="password"
                        min={6}
                        type="password"
                        message="*Password is required"
                        placeholder="At least 6 characters"
                        register={register}
                        errors={errors}
                    />
                </div>

                <button
                    disabled={loader}
                    className="bg-button-gradient flex gap-2 items-center justify-center font-semibold text-white w-full py-2.5 rounded-xl shadow-md hover:opacity-95 transition-all mt-6 disabled:opacity-70"
                    type="submit"
                >
                    {loader ? (
                        <>
                            <Spinners /> Creating account...
                        </>
                    ) : (
                        "Register"
                    )}
                </button>

                <p className="text-center text-sm text-slate-600 mt-6">
                    Already have an account?{" "}
                    <Link
                        className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                        to="/login"
                    >
                        Sign In
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Register;