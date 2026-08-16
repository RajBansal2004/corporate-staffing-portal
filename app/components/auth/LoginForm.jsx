"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useDispatch } from "react-redux";

import { useForm } from "react-hook-form";

import { z } from "zod";

import { zodResolver } from "@hookform/resolvers/zod";

import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

import { loginAPI, candidateLoginAPI } from "@/app/services/auth.service";

import {
    loginStart,
    loginSuccess,
    loginFailure
} from "@/app/redux/slices/authSlice";

import { setTokens } from "@/app/services/token.service";

const schema = z.object({

    email: z.string().min(1, "Email is required"),

    password: z.string().min(1, "Password is required")

});

export default function LoginForm({

    title,

    allowedRoles,

    redirect,

    showRegister = false,
    type = "admin"

}) {

    const router = useRouter();

    const dispatch = useDispatch();

    const [loading, setLoading] = useState(false);

    const [showPassword, setShowPassword] = useState(false);

    const {

        register,

        handleSubmit,

        formState: { errors }

    } = useForm({

        resolver: zodResolver(schema)

    });

    const onSubmit = async (data) => {

        try {

            setLoading(true);

            dispatch(loginStart());

            const response =
                type === "candidate"
                    ? await candidateLoginAPI(data)
                    : await loginAPI(data);

            const result = response.data.data;

            /*
            --------------------------------
            Role Validation
            --------------------------------
            */

            if (

                !allowedRoles.includes(

                    result.user.role

                )

            ) {

                dispatch(loginFailure());

                toast.error(

                    `This account is not authorized for ${title}.`

                );

                return;

            }

            /*
            --------------------------------
            Save Login
            --------------------------------
            */

            dispatch(

                loginSuccess({

                    user: result.user,

                    accessToken: result.token,

                    refreshToken:

                        result.refreshToken ?? null

                })

            );

            setTokens(

                result.token,

                result.refreshToken

            );

            toast.success(

                response.data.message

            );

            router.push(redirect);

        }

        catch (err) {

            dispatch(loginFailure());

            toast.error(

                err?.response?.data?.message ||

                "Login Failed"

            );

        }

        finally {

            setLoading(false);

        }

    };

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

            <div className="relative z-10 w-full max-w-md px-5">

                <div

                    className="
                    bg-white
                    border
                    border-white/60
                    rounded-2xl
                    p-8
                    shadow-[0_8px_40px_rgba(15,23,42,.12)]
                    "

                >

                    <h1 className="text-center text-2xl font-bold text-[#0D3B8E]">

                        {title}

                    </h1>

                    <p className="text-center text-gray-500 text-sm mt-2 mb-8">

                        Welcome Back

                    </p>

                    <form

                        onSubmit={handleSubmit(onSubmit)}

                        className="space-y-4"

                    >

                        {/* Email */}

                        <div>

                            <label className="block text-sm mb-2">

                                Email Address

                            </label>

                            <input

                                type="email"

                                placeholder="Enter Email Address"

                                {...register("email")}

                                className="
                                w-full
                                h-12
                                rounded-lg
                                border
                                border-[#D9E2F2]
                                px-4
                                outline-none
                                focus:border-[#0D3B8E]
                                focus:ring-4
                                focus:ring-[#0D3B8E]/10
                                "

                            />

                            {

                                errors.email &&

                                <p className="text-xs text-red-500 mt-1">

                                    {errors.email.message}

                                </p>

                            }

                        </div>

                        {/* Password */}

                        <div>

                            <label className="block text-sm mb-2">

                                Password

                            </label>

                            <div className="relative">

                                <input

                                    type={

                                        showPassword

                                            ?

                                            "text"

                                            :

                                            "password"

                                    }

                                    placeholder="Enter Password"

                                    {...register("password")}

                                    className="
                                    w-full
                                    h-12
                                    rounded-lg
                                    border
                                    border-[#D9E2F2]
                                    px-4
                                    pr-12
                                    outline-none
                                    focus:border-[#0D3B8E]
                                    focus:ring-4
                                    focus:ring-[#0D3B8E]/10
                                    "

                                />

                                <button

                                    type="button"

                                    onClick={() =>

                                        setShowPassword(

                                            !showPassword

                                        )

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

                                <p className="text-xs text-red-500 mt-1">

                                    {errors.password.message}

                                </p>

                            }

                        </div>

                        <div className="flex justify-end">

                            <Link
                                href={
                                    type === "admin"
                                        ? "/admin/forgot-password"
                                        : type === "employee"
                                            ? "/employee/forgot-password"
                                            : "/candidate/forgot-password"
                                }
                                className="text-[#0D3B8E] text-sm hover:underline"
                            >
                                Forgot Password?
                            </Link>

                        </div>

                        <button

                            disabled={loading}

                            type="submit"

                            className="
                            w-full
                            h-12
                            rounded-lg
                            bg-[#0D3B8E]
                            text-white
                            font-semibold
                            hover:bg-[#082F74]
                            disabled:opacity-70
                            "

                        >

                            {

                                loading

                                    ?

                                    "Please wait..."

                                    :

                                    "Login"

                            }

                        </button>

                        {

                            showRegister &&

                            <div className="text-center text-sm mt-4">

                                Don't have an account?

                                <Link

                                    href="/candidate/register"

                                    className="ml-2 text-[#0D3B8E] font-semibold"

                                >

                                    Register Now

                                </Link>

                            </div>

                        }

                    </form>

                </div>

            </div>

        </section>

    );

}