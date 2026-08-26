"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  UserPlus,
  ArrowLeft,
} from "lucide-react";

import { registerCandidate } from "@/app/services/candidate.service";

const schema = z
  .object({
    firstName: z.string().min(2, "First Name is required"),
    lastName: z.string().min(2, "Last Name is required"),
    email: z.string().email("Valid Email Required"),
    mobile: z.string().min(10, "Valid Mobile Number"),
    password: z.string().min(6, "Minimum 6 Characters"),
    confirmPassword: z.string().min(1, "Please confirm password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function CandidateRegisterForm() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data) {
    try {
      setLoading(true);
      const res = await registerCandidate(data);
      toast.success(res.message || "Account created successfully!");
      router.push("/candidate/login");
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="relative min-h-screen lg:h-screen lg:max-h-screen flex flex-col justify-center lg:justify-between items-center p-3 sm:p-4 lg:py-3 lg:px-6 overflow-x-hidden lg:overflow-hidden">
      {/* ========================================================================= */}
      {/* 1. BACKGROUND: EXACT PROJECT BACKGROUND PRESERVED                        */}
      {/* ========================================================================= */}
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

      {/* ========================================================================= */}
      {/* 2. MAIN REGISTRATION CARD CONTAINER                                       */}
      {/* Fits comfortably within 100vh desktop viewports with zero vertical scroll */}
      {/* ========================================================================= */}
      <div className="relative z-10 w-full max-w-[620px] my-auto">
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
            px-4.5
            py-4
            sm:px-6
            sm:py-5
            lg:px-7
            lg:py-4.5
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
              lg:top-4
              lg:left-4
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
          {/* Header Branding Block */}
          <div className="flex items-center justify-center gap-2.5 w-full mb-2 pb-1.5 border-b border-slate-200/60">
            <div className="w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-full overflow-hidden bg-white border border-[#0D3B8E]/20 shadow-2xs flex items-center justify-center p-0.5 shrink-0">
              <Image
                src="/logo.png"
                alt="SV Infratech Logo"
                width={32}
                height={32}
                className="w-full h-full object-cover rounded-full"
                priority
              />
            </div>
            <div className="text-left">
              <h2 className="text-[14.5px] sm:text-[16px] font-bold tracking-tight text-[#0D3B8E] leading-none">
                SV INFRATECH
              </h2>
              <p className="text-[8px] sm:text-[8.5px] font-semibold uppercase tracking-[1.5px] text-slate-500 mt-0.5">
                SERVICES PRIVATE LIMITED
              </p>
            </div>
          </div>

          {/* Form Header */}
          <div className="text-center flex flex-col items-center mb-2 sm:mb-2.5 lg:mb-3">
            {/* Circular Profile Icon Badge */}
            <div className="w-9.5 h-9.5 sm:w-10 sm:h-10 rounded-full bg-[#EEF4FF] border border-[#0D3B8E]/15 shadow-2xs flex items-center justify-center mb-1 mx-auto text-[#0D3B8E]">
              <User className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-[#0D3B8E]" />
            </div>

            {/* Title */}
            <h1 className="text-[18px] sm:text-[21px] font-bold text-[#0D3B8E] tracking-tight text-center">
              Candidate Registration
            </h1>

            {/* Subtitle */}
            <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 text-center">
              Create your candidate account to apply for jobs.
            </p>

            {/* Orange Accent Line */}
            <div className="w-7 sm:w-8 h-[2px] sm:h-[2.5px] bg-[#E86A17] rounded-full mt-1 mx-auto" />
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-2 sm:space-y-2.5">
            {/* 2-Column Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5 lg:gap-3">
              {/* First Name */}
              <div>
                <label className="block text-[11px] sm:text-[11.5px] font-medium text-slate-700 mb-0.5">
                  First Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <User className="w-3.5 h-3.5" />
                  </div>
                  <input
                    type="text"
                    placeholder="Enter First Name"
                    {...register("firstName")}
                    className="
                      w-full
                      h-[40px]
                      sm:h-[42px]
                      lg:h-[44px]
                      bg-white/90
                      border
                      border-slate-200/90
                      rounded-lg
                      sm:rounded-xl
                      pl-9
                      pr-3.5
                      text-slate-800
                      text-[12.5px]
                      sm:text-[13px]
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
                {errors.firstName && (
                  <p className="text-[10.5px] sm:text-xs font-medium text-rose-500 mt-0.5 pl-1">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              {/* Last Name */}
              <div>
                <label className="block text-[11px] sm:text-[11.5px] font-medium text-slate-700 mb-0.5">
                  Last Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <User className="w-3.5 h-3.5" />
                  </div>
                  <input
                    type="text"
                    placeholder="Enter Last Name"
                    {...register("lastName")}
                    className="
                      w-full
                      h-[40px]
                      sm:h-[42px]
                      lg:h-[44px]
                      bg-white/90
                      border
                      border-slate-200/90
                      rounded-lg
                      sm:rounded-xl
                      pl-9
                      pr-3.5
                      text-slate-800
                      text-[12.5px]
                      sm:text-[13px]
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
                {errors.lastName && (
                  <p className="text-[10.5px] sm:text-xs font-medium text-rose-500 mt-0.5 pl-1">
                    {errors.lastName.message}
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-[11px] sm:text-[11.5px] font-medium text-slate-700 mb-0.5">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <input
                    type="email"
                    placeholder="Enter Email"
                    {...register("email")}
                    className="
                      w-full
                      h-[40px]
                      sm:h-[42px]
                      lg:h-[44px]
                      bg-white/90
                      border
                      border-slate-200/90
                      rounded-lg
                      sm:rounded-xl
                      pl-9
                      pr-3.5
                      text-slate-800
                      text-[12.5px]
                      sm:text-[13px]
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
                  <p className="text-[10.5px] sm:text-xs font-medium text-rose-500 mt-0.5 pl-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-[11px] sm:text-[11.5px] font-medium text-slate-700 mb-0.5">
                  Mobile Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  <input
                    type="tel"
                    placeholder="Enter Mobile Number"
                    {...register("mobile")}
                    className="
                      w-full
                      h-[40px]
                      sm:h-[42px]
                      lg:h-[44px]
                      bg-white/90
                      border
                      border-slate-200/90
                      rounded-lg
                      sm:rounded-xl
                      pl-9
                      pr-3.5
                      text-slate-800
                      text-[12.5px]
                      sm:text-[13px]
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
                {errors.mobile && (
                  <p className="text-[10.5px] sm:text-xs font-medium text-rose-500 mt-0.5 pl-1">
                    {errors.mobile.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-[11px] sm:text-[11.5px] font-medium text-slate-700 mb-0.5">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-3.5 h-3.5" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter Password"
                    {...register("password")}
                    className="
                      w-full
                      h-[40px]
                      sm:h-[42px]
                      lg:h-[44px]
                      bg-white/90
                      border
                      border-slate-200/90
                      rounded-lg
                      sm:rounded-xl
                      pl-9
                      pr-10
                      text-slate-800
                      text-[12.5px]
                      sm:text-[13px]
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
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-[10.5px] sm:text-xs font-medium text-rose-500 mt-0.5 pl-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-[11px] sm:text-[11.5px] font-medium text-slate-700 mb-0.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-3.5 h-3.5" />
                  </div>
                  <input
                    type={showConfirm ? "text" : "password"}
                    placeholder="Confirm Password"
                    {...register("confirmPassword")}
                    className="
                      w-full
                      h-[40px]
                      sm:h-[42px]
                      lg:h-[44px]
                      bg-white/90
                      border
                      border-slate-200/90
                      rounded-lg
                      sm:rounded-xl
                      pl-9
                      pr-10
                      text-slate-800
                      text-[12.5px]
                      sm:text-[13px]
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
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                    aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
                  >
                    {showConfirm ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-[10.5px] sm:text-xs font-medium text-rose-500 mt-0.5 pl-1">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>
            </div>

            {/* Already have an account row */}
            <div className="text-center pt-0.5">
              <p className="text-[11.5px] sm:text-xs text-slate-600">
                Already have an account?{" "}
                <Link
                  href="/candidate/login"
                  className="text-[#0D3B8E] font-semibold hover:text-[#092B6B] hover:underline transition-colors"
                >
                  Login
                </Link>
              </p>
            </div>

            {/* Create Account Button */}
            <div className="pt-0.5">
              <button
                type="submit"
                disabled={loading}
                className="
                  w-full
                  h-[42px]
                  sm:h-[44px]
                  lg:h-[46px]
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
                  sm:text-[13.5px]
                  shadow-md
                  shadow-[#0D3B8E]/20
                  hover:shadow-lg
                  hover:shadow-[#0D3B8E]/30
                  disabled:opacity-70
                  disabled:cursor-not-allowed
                  disabled:hover:shadow-none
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
                    <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4 text-white/90" />
                    <span>Create Account</span>
                  </>
                )}
              </button>
            </div>

            {/* Security Reassurance */}
            <div className="pt-1 flex items-center justify-center gap-1.5 text-[10px] sm:text-[10.5px] text-slate-500 text-center">
              <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#0D3B8E] shrink-0" />
              <span>Your security is our priority. All data is encrypted and protected.</span>
            </div>
          </form>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. MINIMAL FOOTER                                                         */}
      {/* ========================================================================= */}
      <footer className="relative z-10 text-center py-0.5 hidden lg:block">
        <p className="text-[10.5px] text-slate-500 font-medium">
          &copy; {new Date().getFullYear()} SV INFRATECH SERVICES PRIVATE LIMITED. All rights reserved.
        </p>
      </footer>
    </section>
  );
}