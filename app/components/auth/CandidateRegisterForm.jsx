"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { registerCandidate } from "@/app/services/candidate.service";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useForm } from "react-hook-form";

import { z } from "zod";

import { zodResolver } from "@hookform/resolvers/zod";

import { Eye, EyeOff } from "lucide-react";

const schema = z.object({

    firstName: z.string().min(2, "First Name is required"),

    lastName: z.string().min(2, "Last Name is required"),

    email: z.string().email("Valid Email Required"),

    mobile: z.string().min(10, "Valid Mobile Number"),

    password: z.string().min(6, "Minimum 6 Characters"),

    confirmPassword: z.string()

}).refine(

    (data) => data.password === data.confirmPassword,

    {

        message: "Passwords do not match",

        path: ["confirmPassword"]

    }

);

export default function CandidateRegisterForm() {

    const router = useRouter();

    const [loading, setLoading] = useState(false);

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirm, setShowConfirm] = useState(false);

    const {

        register,

        handleSubmit,

        formState: { errors }

    } = useForm({

        resolver: zodResolver(schema)

    });

 async function onSubmit(data) {

    try {

        setLoading(true);

        const res = await registerCandidate(data);

        toast.success(res.message);

        router.push("/candidate/login");

    } catch (err) {

        toast.error(

            err.response?.data?.message ||

            "Registration Failed"

        );

    } finally {

        setLoading(false);

    }

}

    return (

        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

            {/* Background */}

            <div className="absolute inset-0">

                <Image

                    src="/team.jpg"

                    alt="Background"

                    fill

                    priority

                    className="object-cover"

                />

            </div>

            {/* Overlay */}

            <div className="absolute inset-0 bg-white/65 backdrop-blur-[2px]" />

            {/* Card */}

            <div className="relative z-10 w-full max-w-3xl px-5 py-10">

                <div className="bg-white border border-white/60 rounded-3xl shadow-[0_8px_40px_rgba(15,23,42,.12)] p-8 lg:p-10">

                    <h1 className="text-3xl font-bold text-center text-[#0D3B8E]">

                        Candidate Registration

                    </h1>

                    <p className="text-center text-slate-500 mt-2 mb-8">

                        Create your candidate account to apply for jobs.

                    </p>

                    <form

                        onSubmit={handleSubmit(onSubmit)}

                        className="grid grid-cols-1 md:grid-cols-2 gap-5"
                    >

                        {/* First Name */}

                        <div>

                            <label className="block mb-2 text-sm font-medium">

                                First Name

                            </label>

                            <input

                                type="text"

                                placeholder="Enter First Name"

                                {...register("firstName")}

                                className="w-full h-12 rounded-xl border border-[#D9E2F2] px-4 outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10"

                            />

                            {errors.firstName &&

                                <p className="text-xs text-red-500 mt-1">

                                    {errors.firstName.message}

                                </p>

                            }

                        </div>

                        {/* Last Name */}

                        <div>

                            <label className="block mb-2 text-sm font-medium">

                                Last Name

                            </label>

                            <input

                                type="text"

                                placeholder="Enter Last Name"

                                {...register("lastName")}

                                className="w-full h-12 rounded-xl border border-[#D9E2F2] px-4 outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10"

                            />

                            {errors.lastName &&

                                <p className="text-xs text-red-500 mt-1">

                                    {errors.lastName.message}

                                </p>

                            }

                        </div>

                        {/* Email */}

                        <div>

                            <label className="block mb-2 text-sm font-medium">

                                Email Address

                            </label>

                            <input

                                type="email"

                                placeholder="Enter Email"

                                {...register("email")}

                                className="w-full h-12 rounded-xl border border-[#D9E2F2] px-4 outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10"

                            />

                            {errors.email &&

                                <p className="text-xs text-red-500 mt-1">

                                    {errors.email.message}

                                </p>

                            }

                        </div>

                        {/* Mobile */}

                        <div>

                            <label className="block mb-2 text-sm font-medium">

                                Mobile Number

                            </label>

                            <input

                                type="text"

                                placeholder="Enter Mobile Number"

                                {...register("mobile")}

                                className="w-full h-12 rounded-xl border border-[#D9E2F2] px-4 outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10"

                            />

                            {errors.mobile &&

                                <p className="text-xs text-red-500 mt-1">

                                    {errors.mobile.message}

                                </p>

                            }

                        </div>
                        {/* Password */}

                        <div>

                            <label className="block mb-2 text-sm font-medium">

                                Password

                            </label>

                            <div className="relative">

                                <input

                                    type={showPassword ? "text" : "password"}

                                    placeholder="Enter Password"

                                    {...register("password")}

                                    className="w-full h-12 rounded-xl border border-[#D9E2F2] px-4 pr-12 outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10"

                                />

                                <button

                                    type="button"

                                    onClick={() => setShowPassword(!showPassword)}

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

                            {errors.password &&

                                <p className="text-xs text-red-500 mt-1">

                                    {errors.password.message}

                                </p>

                            }

                        </div>

                        {/* Confirm Password */}

                        <div>

                            <label className="block mb-2 text-sm font-medium">

                                Confirm Password

                            </label>

                            <div className="relative">

                                <input

                                    type={showConfirm ? "text" : "password"}

                                    placeholder="Confirm Password"

                                    {...register("confirmPassword")}

                                    className="w-full h-12 rounded-xl border border-[#D9E2F2] px-4 pr-12 outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10"

                                />

                                <button

                                    type="button"

                                    onClick={() => setShowConfirm(!showConfirm)}

                                    className="absolute right-4 top-1/2 -translate-y-1/2"

                                >

                                    {

                                        showConfirm

                                            ?

                                            <EyeOff size={18} />

                                            :

                                            <Eye size={18} />

                                    }

                                </button>

                            </div>

                            {errors.confirmPassword &&

                                <p className="text-xs text-red-500 mt-1">

                                    {errors.confirmPassword.message}

                                </p>

                            }

                        </div>
                        <div className="md:col-span-2 mt-2">

                            <p className="text-center text-sm text-slate-500">

                                Already have an account?

                                <Link

                                    href="/candidate/login"

                                    className="text-[#0D3B8E] font-semibold ml-2"

                                >

                                    Login

                                </Link>

                            </p>

                        </div>
                        {/* Submit Button */}

                        <div className="md:col-span-2 mt-4">

                            <button

                                type="submit"

                                disabled={loading}

                                className="
        w-full
        h-12
        rounded-xl
        bg-[#0D3B8E]
        text-white
        font-semibold
        hover:bg-[#082F74]
        transition
        disabled:opacity-60
        disabled:cursor-not-allowed
        "

                            >

                                {

                                    loading

                                        ? "Creating Account..."

                                        : "Create Account"

                                }

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </section>

    );

}