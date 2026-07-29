"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { forgotPasswordAPI } from "../../services/auth.service";

export default function ForgotPasswordForm({
    title,
    loginUrl,
}) {

    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {

        try {

            setLoading(true);

            const res = await forgotPasswordAPI(data.email);

            toast.success(res.data.message);

        } catch (err) {

            toast.error(
                err.response?.data?.message ||
                "Unable to send reset link."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <section className="relative min-h-screen flex items-center justify-center">

            <div className="absolute inset-0">
                <Image
                    src="/team.jpg"
                    fill
                    priority
                    alt=""
                    className="object-cover"
                />
            </div>

            <div className="absolute inset-0 bg-white/70 backdrop-blur-sm" />

            <div className="relative z-10 w-full max-w-md">

                <div className="bg-white rounded-2xl shadow-xl p-8">

                    <h1 className="text-2xl font-bold text-center text-[#0D3B8E]">
                        {title}
                    </h1>

                    <p className="text-center text-gray-500 mt-2 mb-8">
                        Enter your registered email address.
                    </p>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-5"
                    >

                        <div>

                            <label className="block mb-2 text-sm">
                                Email Address
                            </label>

                            <input
                                type="email"
                                {...register("email", {
                                    required: "Email is required"
                                })}
                                className="w-full h-12 border rounded-lg px-4"
                                placeholder="Enter Email"
                            />

                            {errors.email && (
                                <p className="text-red-500 text-xs mt-1">
                                    {errors.email.message}
                                </p>
                            )}

                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full h-12 rounded-lg bg-[#0D3B8E] text-white font-semibold"
                        >
                            {
                                loading
                                    ? "Sending..."
                                    : "Send Reset Link"
                            }
                        </button>

                        <div className="text-center">

                            <Link
                                href={loginUrl}
                                className="text-[#0D3B8E] text-sm hover:underline"
                            >
                                Back to Login
                            </Link>

                        </div>

                    </form>

                </div>

            </div>

        </section>

    );

}