"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { resetPasswordAPI } from "@/app/services/auth.service";

export default function ResetPasswordForm() {

    const router = useRouter();

    const searchParams = useSearchParams();

    const token = searchParams.get("token");

    const [loading, setLoading] = useState(false);

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const {

        register,

        handleSubmit,

        watch,

        formState: { errors }

    } = useForm();

    const password = watch("password");

    const onSubmit = async (data) => {

        try {

            setLoading(true);

            await resetPasswordAPI({

                token,

                password: data.password

            });

            toast.success("Password updated successfully.");

            router.push("/login");

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to reset password."

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <section className="relative min-h-screen flex items-center justify-center">

            <div className="absolute inset-0">

                <Image

                    src="/team.jpg"

                    alt=""

                    fill

                    className="object-cover"

                />

            </div>

            <div className="absolute inset-0 bg-white/70 backdrop-blur-sm" />

            <div className="relative z-10 w-full max-w-md">

                <div className="bg-white rounded-2xl shadow-xl p-8">

                    <h1 className="text-2xl font-bold text-center text-[#0D3B8E]">

                        Reset Password

                    </h1>

                    <p className="text-center text-gray-500 mt-2 mb-8">

                        Create your new password.

                    </p>

                    <form

                        onSubmit={handleSubmit(onSubmit)}

                        className="space-y-5"

                    >

                        {/* Password */}

                        <div>

                            <label className="block mb-2 text-sm">

                                New Password

                            </label>

                            <div className="relative">

                                <input

                                    type={showPassword ? "text" : "password"}

                                    {...register("password", {

                                        required: "Password is required",

                                        minLength: {

                                            value: 8,

                                            message: "Minimum 8 characters"

                                        }

                                    })}

                                    className="w-full h-12 border rounded-lg px-4 pr-12"

                                />

                                <button

                                    type="button"

                                    onClick={() =>

                                        setShowPassword(!showPassword)

                                    }

                                    className="absolute right-4 top-1/2 -translate-y-1/2"

                                >

                                    {

                                        showPassword

                                            ?

                                            <EyeOff size={18} />

                                            :

                                            <Eye size={18} />

                                    }

                                </button>

                            </div>

                            {

                                errors.password &&

                                <p className="text-red-500 text-xs mt-1">

                                    {errors.password.message}

                                </p>

                            }

                        </div>

                        {/* Confirm */}

                        <div>

                            <label className="block mb-2 text-sm">

                                Confirm Password

                            </label>

                            <div className="relative">

                                <input

                                    type={

                                        showConfirmPassword

                                            ?

                                            "text"

                                            :

                                            "password"

                                    }

                                    {...register(

                                        "confirmPassword",

                                        {

                                            required: "Confirm password",

                                            validate: value =>

                                                value === password ||

                                                "Passwords do not match"

                                        }

                                    )}

                                    className="w-full h-12 border rounded-lg px-4 pr-12"

                                />

                                <button

                                    type="button"

                                    onClick={() =>

                                        setShowConfirmPassword(

                                            !showConfirmPassword

                                        )

                                    }

                                    className="absolute right-4 top-1/2 -translate-y-1/2"

                                >

                                    {

                                        showConfirmPassword

                                            ?

                                            <EyeOff size={18} />

                                            :

                                            <Eye size={18} />

                                    }

                                </button>

                            </div>

                            {

                                errors.confirmPassword &&

                                <p className="text-red-500 text-xs mt-1">

                                    {

                                        errors.confirmPassword.message

                                    }

                                </p>

                            }

                        </div>

                        <button

                            disabled={loading}

                            className="w-full h-12 rounded-lg bg-[#0D3B8E] text-white font-semibold"

                        >

                            {

                                loading

                                    ?

                                    "Updating..."

                                    :

                                    "Reset Password"

                            }

                        </button>

                    </form>

                </div>

            </div>

        </section>

    );

}