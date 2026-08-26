"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ShieldCheck,
  Users,
  BarChart3,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";

import { loginAPI, candidateLoginAPI } from "@/app/services/auth.service";
import {
  loginStart,
  loginSuccess,
  loginFailure,
} from "@/app/redux/slices/authSlice";
import { setTokens } from "@/app/services/token.service";

const schema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(1, "Password is required"),
});

export default function LoginForm({
  title,
  allowedRoles,
  redirect,
  showRegister = false,
  type = "admin",
}) {
  const router = useRouter();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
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
      if (!allowedRoles.includes(result.user.role)) {
        dispatch(loginFailure());
        toast.error(`This account is not authorized for ${title}.`);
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
          refreshToken: result.refreshToken ?? null,
        })
      );

      setTokens(result.token, result.refreshToken);

      toast.success(response.data.message || "Login successful");
      router.push(redirect);
    } catch (err) {
      dispatch(loginFailure());
      toast.error(err?.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen lg:h-screen lg:max-h-screen flex flex-col justify-center lg:justify-between items-center p-3 sm:p-4 lg:p-6 overflow-x-hidden lg:overflow-hidden">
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

      {/* Desktop Top Spacer for perfect vertical alignment */}
      <div className="hidden lg:block h-1" />

      {/* ========================================================================= */}
      {/* 2. MAIN UNIFIED GLASS CONTAINER                                           */}
      {/* Fits inside the viewport with zero vertical scroll on desktop and mobile  */}
      {/* ========================================================================= */}
      <div className="relative z-10 w-full max-w-[390px] sm:max-w-[430px] lg:max-w-[920px] my-auto lg:h-[min(570px,calc(100vh-60px))] flex items-center">
        <div
          className="
            relative
            w-full
            h-full
            bg-white/75
            backdrop-blur-[18px]
            [-webkit-backdrop-filter:blur(18px)]
            rounded-[20px]
            sm:rounded-[22px]
            lg:rounded-[26px]
            border
            border-white/80
            shadow-[0_16px_50px_-12px_rgba(13,59,142,0.12),0_6px_24px_-8px_rgba(0,0,0,0.05)]
            overflow-hidden
            flex
            flex-col
            lg:flex-row
          "
        >
          {/* Subtle Back to Home Button */}
          <Link
            href="/"
            aria-label="Back to Home"
            title="Back to Home"
            className="
              absolute
              top-2.5
              left-2.5
              sm:top-3
              sm:left-3
              lg:top-3.5
              lg:left-3.5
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

          {/* ===================================================================== */}
          {/* 3. LEFT COLUMN: SV INFRATECH BRANDING & VALUE PROPOSITION (48% WIDTH) */}
          {/* (Hidden on mobile/tablet, preserved 100% on desktop)                  */}
          {/* ===================================================================== */}
          <div
            className="
              hidden
              lg:flex
              lg:w-[48%]
              flex-col
              justify-between
              p-6
              xl:p-7
              relative
              border-r
              border-slate-200/50
              overflow-hidden
            "
          >
            {/* Top Corporate Branding (Center-aligned) */}
            <div className="flex items-center justify-center gap-2.5 w-full z-10">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-white border border-[#0D3B8E]/20 shadow-2xs flex items-center justify-center p-0.5 shrink-0">
                <Image
                  src="/logo.png"
                  alt="SV Infratech Logo"
                  width={36}
                  height={36}
                  className="w-full h-full object-cover rounded-full"
                  priority
                />
              </div>
              <div className="text-left">
                <h2 className="text-[17px] font-bold tracking-tight text-[#0D3B8E] leading-none">
                  SV INFRATECH
                </h2>
                <p className="text-[9px] font-semibold uppercase tracking-[1.6px] text-slate-500 mt-0.5">
                  SERVICES PRIVATE LIMITED
                </p>
              </div>
            </div>

            {/* Middle Section: Hero Headline & Feature Rows */}
            <div className="my-auto py-1 z-10">
              {/* Headline */}
              <div className="mb-3">
                <h1 className="text-[23px] xl:text-[26px] font-extrabold tracking-tight leading-[1.15]">
                  <span className="text-[#0D3B8E] block">Smart Infrastructure.</span>
                  <span className="text-[#E86A17] block mt-0.5">Stronger Future.</span>
                </h1>
                <p className="text-slate-600 text-xs mt-1.5 max-w-[320px] leading-relaxed">
                  Manage operations, teams, projects, and workforce efficiently through one secure platform.
                </p>
              </div>

              {/* 3 Refined Compact Feature Rows */}
              <div className="space-y-1.5 max-w-[330px]">
                {/* Feature 1 */}
                <div className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg bg-white/50 hover:bg-white/75 border border-white/70 transition-all duration-150 group">
                  <div className="w-6.5 h-6.5 rounded-md bg-[#EEF4FF] text-[#0D3B8E] flex items-center justify-center shrink-0 group-hover:bg-[#0D3B8E] group-hover:text-white transition-colors duration-150">
                    <Users className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h3 className="text-[12px] font-semibold text-slate-800 leading-tight">
                      Manage Operations
                    </h3>
                    <p className="text-[10.5px] text-slate-500 leading-tight mt-0.5">
                      Organize teams, projects, and daily operations efficiently.
                    </p>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg bg-white/50 hover:bg-white/75 border border-white/70 transition-all duration-150 group">
                  <div className="w-6.5 h-6.5 rounded-md bg-[#EEF4FF] text-[#0D3B8E] flex items-center justify-center shrink-0 group-hover:bg-[#0D3B8E] group-hover:text-white transition-colors duration-150">
                    <BarChart3 className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h3 className="text-[12px] font-semibold text-slate-800 leading-tight">
                      Track Performance
                    </h3>
                    <p className="text-[10.5px] text-slate-500 leading-tight mt-0.5">
                      Monitor workforce activity and operational performance.
                    </p>
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg bg-white/50 hover:bg-white/75 border border-white/70 transition-all duration-150 group">
                  <div className="w-6.5 h-6.5 rounded-md bg-[#EEF4FF] text-[#0D3B8E] flex items-center justify-center shrink-0 group-hover:bg-[#0D3B8E] group-hover:text-white transition-colors duration-150">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h3 className="text-[12px] font-semibold text-slate-800 leading-tight">
                      Secure &amp; Reliable
                    </h3>
                    <p className="text-[10.5px] text-slate-500 leading-tight mt-0.5">
                      Keep your business data protected with secure access.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Highway / Architecture Vector Graphic in Lower Right */}
            <div className="absolute right-0 bottom-0 w-[190px] h-[135px] pointer-events-none select-none opacity-25 overflow-hidden">
              <svg
                viewBox="0 0 240 170"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                {/* Curved Infrastructure Road */}
                <path
                  d="M0 170 C70 135 130 150 240 30 L240 170 Z"
                  fill="url(#left-skyline-grad-1)"
                />
                <path
                  d="M0 170 C80 155 150 160 240 90 L240 170 Z"
                  fill="url(#left-skyline-grad-2)"
                />
                <path
                  d="M20 170 C90 165 155 170 240 130 L240 170 Z"
                  fill="#E86A17"
                  fillOpacity="0.8"
                />
                {/* Stylized Modern Buildings */}
                <rect x="130" y="55" width="14" height="65" rx="1.5" fill="#0D3B8E" fillOpacity="0.16" />
                <rect x="148" y="35" width="20" height="85" rx="1.5" fill="#0D3B8E" fillOpacity="0.22" />
                <rect x="172" y="20" width="18" height="100" rx="1.5" fill="#0D3B8E" fillOpacity="0.28" />
                <rect x="194" y="40" width="16" height="85" rx="1.5" fill="#0D3B8E" fillOpacity="0.22" />
                <rect x="214" y="28" width="20" height="100" rx="1.5" fill="#0D3B8E" fillOpacity="0.18" />
                <defs>
                  <linearGradient id="left-skyline-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0D3B8E" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#0D3B8E" stopOpacity="0.4" />
                  </linearGradient>
                  <linearGradient id="left-skyline-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0D3B8E" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#072352" stopOpacity="0.95" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          {/* ===================================================================== */}
          {/* 4. RIGHT COLUMN: LOGIN FORM (52% WIDTH ON DESKTOP)                    */}
          {/* ===================================================================== */}
          <div
            className="
              w-full
              lg:w-[52%]
              flex
              flex-col
              justify-between
              p-4
              sm:p-5
              lg:p-6
              xl:p-7
              bg-white/80
              backdrop-blur-xs
            "
          >
            {/* Mobile Header (Shown on mobile/tablet only, compact & balanced) */}
            <div className="lg:hidden flex items-center justify-center gap-2.5 mb-1.5 sm:mb-2 pb-1.5 sm:pb-2 border-b border-slate-200/60 w-full">
              <div className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full overflow-hidden bg-white border border-[#0D3B8E]/20 shadow-2xs flex items-center justify-center p-0.5 shrink-0">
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
                <h2 className="text-[14px] sm:text-[14.5px] font-bold tracking-tight text-[#0D3B8E] leading-none">
                  SV INFRATECH
                </h2>
                <p className="text-[8px] font-semibold uppercase tracking-[1.4px] text-slate-500 mt-0.5">
                  SERVICES PRIVATE LIMITED
                </p>
              </div>
            </div>

            {/* Login Form Header (Center-aligned with Circular Icon) */}
            <div className="text-center flex flex-col items-center mb-1 sm:mb-1.5 lg:mb-2.5">
              {/* Circular Login Icon Badge */}
              <div className="w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full bg-[#EEF4FF] border border-[#0D3B8E]/15 shadow-2xs flex items-center justify-center mb-1 sm:mb-1.5 mx-auto text-[#0D3B8E]">
                <User className="w-4 h-4 sm:w-4.5 sm:h-4.5 lg:w-5 lg:h-5 text-[#0D3B8E]" />
              </div>

              {/* Heading (Button's Primary Blue) */}
              <h2 className="text-[17px] sm:text-[19px] lg:text-[21px] font-bold text-[#0D3B8E] tracking-tight text-center">
                {title}
              </h2>

              {/* Subtitle */}
              <p className="text-[11px] sm:text-[11.5px] lg:text-[12px] text-slate-500 mt-0.5 text-center">
                Welcome back! Please sign in to continue.
              </p>

              {/* Orange Accent Line */}
              <div className="w-6 sm:w-7 h-[2px] bg-[#E86A17] rounded-full mt-1 sm:mt-1.5 mx-auto" />
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-2 sm:space-y-2.5 lg:space-y-3 my-auto">
              {/* Email Field */}
              <div>
                <label className="block text-[11px] sm:text-[11.5px] font-medium text-slate-700 mb-0.5 sm:mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <input
                    type="email"
                    placeholder="Enter Email Address"
                    {...register("email")}
                    className="
                      w-full
                      h-[38px]
                      sm:h-[39px]
                      lg:h-[42px]
                      bg-white/90
                      border
                      border-slate-200/90
                      rounded-lg
                      sm:rounded-xl
                      pl-9
                      sm:pl-10
                      pr-4
                      text-slate-800
                      text-[12px]
                      sm:text-[12.5px]
                      lg:text-sm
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
                  <p className="text-[10px] sm:text-[10.5px] font-medium text-rose-500 mt-0.5 pl-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-[11px] sm:text-[11.5px] font-medium text-slate-700 mb-0.5 sm:mb-1">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter Password"
                    {...register("password")}
                    className="
                      w-full
                      h-[38px]
                      sm:h-[39px]
                      lg:h-[42px]
                      bg-white/90
                      border
                      border-slate-200/90
                      rounded-lg
                      sm:rounded-xl
                      pl-9
                      sm:pl-10
                      pr-10
                      sm:pr-11
                      text-slate-800
                      text-[12px]
                      sm:text-[12.5px]
                      lg:text-sm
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
                    className="absolute inset-y-0 right-0 pr-3 sm:pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    ) : (
                      <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-[10px] sm:text-[10.5px] font-medium text-rose-500 mt-0.5 pl-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Forgot Password Link */}
              <div className="flex items-center justify-end pt-0">
                <Link
                  href={
                    type === "admin"
                      ? "/admin/forgot-password"
                      : type === "employee"
                      ? "/employee/forgot-password"
                      : "/candidate/forgot-password"
                  }
                  className="text-[11px] sm:text-[11.5px] font-semibold text-[#0D3B8E] hover:text-[#092B6B] hover:underline transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* Login Button */}
              <button
                disabled={loading}
                type="submit"
                className="
                  w-full
                  h-[40px]
                  sm:h-[42px]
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
                  text-[12.5px]
                  sm:text-[13px]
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
                    <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Please wait...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/90" />
                    <span>Login</span>
                  </>
                )}
              </button>

              {/* Candidate Registration Link if configured */}
              {showRegister && (
                <div className="text-center text-[11px] sm:text-[11.5px] text-slate-600 pt-0.5">
                  Don&apos;t have an account?{" "}
                  <Link
                    href="/candidate/register"
                    className="text-[#0D3B8E] font-semibold hover:underline"
                  >
                    Register Now
                  </Link>
                </div>
              )}
            </form>

            {/* Horizontal Security Reassurance */}
            <div className="pt-1.5 flex items-center justify-center gap-1.5 text-[9.5px] sm:text-[10px] text-slate-500 text-center">
              <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#0D3B8E] shrink-0" />
              <span>Your security is our priority. All data is encrypted and protected.</span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 5. MINIMAL FOOTER (Visible on desktop screens where space allows)         */}
      {/* ========================================================================= */}
      <footer className="relative z-10 text-center py-1 hidden lg:block">
        <p className="text-[10.5px] text-slate-500 font-medium">
          &copy; {new Date().getFullYear()} SV INFRATECH SERVICES PRIVATE LIMITED. All rights reserved.
        </p>
      </footer>
    </section>
  );
}