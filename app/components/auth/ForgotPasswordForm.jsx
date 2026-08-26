"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { User, Mail, ArrowLeft, ShieldCheck } from "lucide-react";
import { forgotPasswordAPI } from "../../services/auth.service";

export default function ForgotPasswordForm({
    title = "Forgot Password",
    loginUrl = "/admin/login",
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
            toast.success(res?.data?.message || "Reset link sent successfully!");
        } catch (err) {
            toast.error(
                err.response?.data?.message || "Unable to send reset link."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="relative min-h-screen lg:h-screen lg:max-h-screen flex flex-col justify-center lg:justify-between items-center p-3 sm:p-4 lg:py-3 lg:px-6 overflow-x-hidden lg:overflow-hidden">
            {/* Background Office Image */}
            <div className="absolute inset-0 -z-20">
                <Image
                    src="/team.jpg"
                    alt="Background"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                />
            </div>

            {/* Background Overlay */}
            <div className="absolute inset-0 bg-white/65 backdrop-blur-[2px] -z-10" />

            {/* Top Spacer for balanced desktop vertical positioning */}
            <div className="hidden lg:block h-0.5" />

            {/* Main Glass Card Container */}
            <div className="relative z-10 w-full max-w-[430px] sm:max-w-[450px] my-auto">
                <div
                    className="
                        relative
                        w-full
                        bg-white/75
                        backdrop-blur-[18px]
                        [-webkit-backdrop-filter:blur(18px)]
                        rounded-[20px]
                        sm:rounded-[26px]
                        border
                        border-white/80
                        shadow-[0_20px_60px_-15px_rgba(13,59,142,0.12),0_8px_30px_-10px_rgba(0,0,0,0.06)]
                        px-5
                        py-5
                        sm:px-7
                        sm:py-6
                        flex
                        flex-col
                    "
                >
                    {/* Subtle Back to Home Button */}
                    <Link
                        href="/"
                        aria-label="Back to Home"
                        title="Back to Home"
                        className="
                            absolute
                            top-3
                            left-3
                            sm:top-3.5
                            sm:left-3.5
                            z-30
                            flex
                            items-center
                            gap-1.5
                            px-2.5
                            py-1
                            rounded-full
                            text-slate-500
                            hover:text-[#0D3B8E]
                            bg-white/70
                            hover:bg-white/95
                            border
                            border-slate-200/70
                            shadow-2xs
                            transition-all
                            duration-150
                            group
                        "
                    >
                        <ArrowLeft className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#0D3B8E] group-hover:-translate-x-0.5 transition-transform duration-150" />
                        <span className="text-[11px] font-semibold text-slate-600 group-hover:text-[#0D3B8E]">
                            Home
                        </span>
                    </Link>

                    {/* 1. Header Branding Block */}
                    <div className="flex items-center justify-center gap-2.5 w-full mb-3 pb-2.5 border-b border-slate-200/60">
                        <div className="w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-full overflow-hidden bg-white border border-[#0D3B8E]/20 shadow-2xs flex items-center justify-center p-0.5 shrink-0">
                            <Image
                                src="/logo.png"
                                alt="SV Infratech Logo"
                                width={34}
                                height={34}
                                className="w-full h-full object-cover rounded-full"
                                priority
                            />
                        </div>
                        <div className="text-left">
                            <h2 className="text-[15px] sm:text-[16px] font-bold tracking-tight text-[#0D3B8E] leading-none">
                                SV INFRATECH
                            </h2>
                            <p className="text-[8px] sm:text-[8.5px] font-semibold uppercase tracking-[1.5px] text-slate-500 mt-0.5">
                                SERVICES PRIVATE LIMITED
                            </p>
                        </div>
                    </div>

                    {/* 2. Form Header */}
                    <div className="text-center flex flex-col items-center mb-4">
                        {/* Circular Account Icon Badge */}
                        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EEF4FF] border border-[#0D3B8E]/15 shadow-2xs flex items-center justify-center mb-1.5 mx-auto text-[#0D3B8E]">
                            <User className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-[#0D3B8E]" />
                        </div>

                        {/* Title */}
                        <h1 className="text-[18px] sm:text-[21px] font-bold text-[#0D3B8E] tracking-tight text-center">
                            {title}
                        </h1>

                        {/* Subtitle */}
                        <p className="text-[11.5px] sm:text-xs text-slate-500 mt-0.5 text-center">
                            Enter your registered email address.
                        </p>

                        {/* Orange Accent Line */}
                        <div className="w-7 sm:w-8 h-[2px] sm:h-[2.5px] bg-[#E86A17] rounded-full mt-1.5 mx-auto" />
                    </div>

                    {/* 3. Form */}
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-3.5"
                    >
                        {/* Email Address Field */}
                        <div>
                            <label className="block text-[11.5px] sm:text-xs font-medium text-slate-700 mb-1">
                                Email Address
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                    <Mail className="w-4 h-4" />
                                </div>
                                <input
                                    type="email"
                                    placeholder="Enter Email"
                                    {...register("email", {
                                        required: "Email is required",
                                    })}
                                    className="
                                        w-full
                                        h-[42px]
                                        sm:h-[44px]
                                        bg-white/90
                                        border
                                        border-slate-200/90
                                        rounded-lg
                                        sm:rounded-xl
                                        pl-10
                                        pr-4
                                        text-slate-800
                                        text-[12.5px]
                                        sm:text-sm
                                        placeholder:text-slate-400
                                        outline-none
                                        transition-all
                                        duration-200
                                        focus:border-[#0D3B8E]
                                        focus:bg-white
                                        focus:ring-4
                                        focus:ring-[#0D3B8E]/10
                                    "
                                />
                            </div>
                            {errors.email && (
                                <p className="text-rose-500 text-xs mt-1 pl-1 font-medium">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Send Reset Link Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="
                                w-full
                                h-[42px]
                                sm:h-[46px]
                                rounded-lg
                                sm:rounded-xl
                                bg-gradient-to-r
                                from-[#0D3B8E]
                                to-[#1248A8]
                                hover:from-[#092B6B]
                                hover:to-[#0D3B8E]
                                active:scale-[0.99]
                                text-white
                                font-semibold
                                text-[13px]
                                sm:text-sm
                                shadow-md
                                shadow-[#0D3B8E]/20
                                hover:shadow-lg
                                hover:shadow-[#0D3B8E]/30
                                disabled:opacity-70
                                disabled:cursor-not-allowed
                                transition-all
                                duration-200
                                flex
                                items-center
                                justify-center
                                gap-2
                                cursor-pointer
                            "
                        >
                            {loading ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    <span>Sending Link...</span>
                                </>
                            ) : (
                                <span>Send Reset Link</span>
                            )}
                        </button>

                        {/* Back to Login Link */}
                        <div className="text-center pt-1">
                            <Link
                                href={loginUrl}
                                className="inline-flex items-center gap-1.5 text-[12px] sm:text-[12.5px] font-semibold text-[#0D3B8E] hover:text-[#092B6B] hover:underline transition-colors"
                            >
                                <ArrowLeft className="w-3.5 h-3.5" />
                                <span>Back to Login</span>
                            </Link>
                        </div>
                    </form>

                    {/* 4. Security Reassurance */}
                    <div className="mt-4 pt-2.5 border-t border-slate-200/50 flex items-center justify-center gap-1.5 text-[10px] text-slate-500 text-center">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#0D3B8E] shrink-0" />
                        <span>Your security is our priority. A verification link will be sent.</span>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="relative z-10 text-center py-1 hidden lg:block">
                <p className="text-[11px] text-slate-500 font-medium">
                    &copy; {new Date().getFullYear()} SV INFRATECH SERVICES PRIVATE LIMITED. All rights reserved.
                </p>
            </footer>
        </section>
    );
}