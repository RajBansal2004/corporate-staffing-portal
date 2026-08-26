"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import { useDispatch } from "react-redux";

import {
    Eye,
    EyeOff,
    Lock,
    ShieldCheck,
    CheckCircle2,
    XCircle,
    Loader2
} from "lucide-react";

import { useForm } from "react-hook-form";

import { z } from "zod";

import { zodResolver } from "@hookform/resolvers/zod";

import { toast } from "sonner";

import { changePasswordAPI } from "../../services/profile.service";

import { logout } from "@/app/redux/slices/authSlice";

import { clearTokens } from "@/app/services/token.service";

const schema = z.object({

    currentPassword: z
        .string()
        .min(1, "Current Password is required"),

    newPassword: z
        .string()
        .min(8, "Minimum 8 characters")
        .regex(/[A-Z]/, "One uppercase letter required")
        .regex(/[a-z]/, "One lowercase letter required")
        .regex(/[0-9]/, "One number required")
        .regex(/[^A-Za-z0-9]/, "One special character required"),

    confirmPassword: z.string()

}).refine(

    (data) => data.newPassword === data.confirmPassword,

    {

        path: ["confirmPassword"],

        message: "Passwords do not match"

    }

);

export default function ChangePasswordForm() {

    const router = useRouter();

    const dispatch = useDispatch();

    const [loading, setLoading] = useState(false);

    const [showCurrent, setShowCurrent] = useState(false);

    const [showNew, setShowNew] = useState(false);

    const [showConfirm, setShowConfirm] = useState(false);

    const {

        register,

        handleSubmit,

        reset,

        watch,

        formState: { errors }

    } = useForm({

        resolver: zodResolver(schema),

        mode: "onChange"

    });

    const password = watch("newPassword", "");

    const rules = {

        length: password.length >= 8,

        upper: /[A-Z]/.test(password),

        lower: /[a-z]/.test(password),

        number: /[0-9]/.test(password),

        special: /[^A-Za-z0-9]/.test(password)

    };

    async function onSubmit(data) {

        if (data.currentPassword === data.newPassword) {

            toast.error(

                "New password must be different from current password."

            );

            return;

        }

        try {

            setLoading(true);

            const payload = {

                currentPassword: data.currentPassword,

                newPassword: data.newPassword

            };

            const res = await changePasswordAPI(payload);

            toast.success(

                res?.data?.message ||

                "Password changed successfully."

            );

            reset();

            dispatch(logout());

            clearTokens();

            router.replace("/");

        }

        catch (err) {

            toast.error(

                err?.response?.data?.message ||

                "Unable to change password."

            );

        }

        finally {

            setLoading(false);

        }

    }

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
            {/* Compact Header */}
            <div className="border-b border-slate-100 px-4 py-2 sm:px-5 sm:py-2.5">
                <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF] border border-[#0D3B8E]/15 text-[#0D3B8E] shadow-2xs">
                        <ShieldCheck size={16} className="text-[#0D3B8E]" />
                    </div>

                    <div>
                        <h2 className="text-sm sm:text-[15px] font-bold tracking-tight text-slate-900 leading-tight">
                            Change Password
                        </h2>

                        <p className="text-[10.5px] sm:text-[11px] text-slate-500 font-medium leading-tight">
                            Create a strong password to keep your account secure.
                        </p>
                    </div>
                </div>
            </div>

            {/* Form Body */}
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-2 sm:space-y-2.5 p-3 sm:p-4"
            >
                {/* 1. Current Password */}
                <PasswordInput
                    label="Current Password"
                    placeholder="Enter current password"
                    register={register("currentPassword")}
                    error={errors.currentPassword?.message}
                    show={showCurrent}
                    setShow={setShowCurrent}
                />

                {/* 2. New Password */}
                <PasswordInput
                    label="New Password"
                    placeholder="Enter new password"
                    register={register("newPassword")}
                    error={errors.newPassword?.message}
                    show={showNew}
                    setShow={setShowNew}
                />

                {/* 3. Confirm Password */}
                <PasswordInput
                    label="Confirm Password"
                    placeholder="Confirm new password"
                    register={register("confirmPassword")}
                    error={errors.confirmPassword?.message}
                    show={showConfirm}
                    setShow={setShowConfirm}
                />

                {/* Compact Password Requirements (EXACTLY 2 ROWS: 3 on Row 1, 2 on Row 2) */}
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-2 sm:p-2.5">
                    <div className="flex items-center gap-1.5">
                        <Lock size={12} className="text-[#0D3B8E]" />
                        <h3 className="text-[11px] sm:text-xs font-bold text-slate-800 tracking-tight leading-tight">
                            Password Requirements
                        </h3>
                    </div>

                    <p className="mt-0.5 text-[10px] sm:text-[10.5px] text-slate-500 font-medium leading-tight">
                        Your password must meet all of the following requirements.
                    </p>

                    {/* Row 1: 3 requirements, Row 2: 2 requirements */}
                    <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1 sm:gap-1.5">
                        {/* Row 1 */}
                        <RequirementItem
                            valid={rules.length}
                            text="Minimum 8 characters"
                        />

                        <RequirementItem
                            valid={rules.upper}
                            text="One uppercase letter"
                        />

                        <RequirementItem
                            valid={rules.lower}
                            text="One lowercase letter"
                        />

                        {/* Row 2 */}
                        <RequirementItem
                            valid={rules.number}
                            text="One number"
                        />

                        <RequirementItem
                            valid={rules.special}
                            text="One special character"
                        />
                    </div>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="
                        flex
                        h-9.5
                        sm:h-10
                        w-full
                        items-center
                        justify-center
                        gap-2
                        rounded-xl
                        bg-[#0D3B8E]
                        hover:bg-[#092B6B]
                        text-xs
                        sm:text-sm
                        font-semibold
                        text-white
                        shadow-2xs
                        transition-all
                        duration-150
                        disabled:cursor-not-allowed
                        disabled:opacity-60
                    "
                >
                    {loading && (
                        <Loader2
                            size={15}
                            className="animate-spin"
                        />
                    )}

                    {loading
                        ? "Changing Password..."
                        : "Change Password"
                    }
                </button>
            </form>
        </div>
    );
}

function PasswordInput({
    label,
    placeholder,
    register,
    error,
    show,
    setShow,
}) {
    return (
        <div>
            <label className="mb-0.5 block text-[11px] sm:text-xs font-semibold text-slate-700 leading-tight">
                {label}
            </label>

            <div className="relative">
                <Lock
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                    {...register}
                    autoComplete={
                        label === "Current Password"
                            ? "current-password"
                            : "new-password"
                    }
                    type={show ? "text" : "password"}
                    placeholder={placeholder}
                    className={`
                        h-9.5
                        sm:h-10
                        w-full
                        rounded-xl
                        border
                        bg-white
                        pl-8.5
                        pr-9
                        text-xs
                        sm:text-sm
                        text-slate-800
                        placeholder-slate-400
                        outline-none
                        transition-all
                        ${
                            error
                                ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                                : "border-slate-300 focus:border-[#0D3B8E] focus:ring-2 focus:ring-[#0D3B8E]/10"
                        }
                    `}
                />

                <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="
                        absolute
                        right-2.5
                        top-1/2
                        -translate-y-1/2
                        text-slate-400
                        hover:text-[#0D3B8E]
                        p-1
                        transition-colors
                    "
                >
                    {show ? (
                        <EyeOff size={14} />
                    ) : (
                        <Eye size={14} />
                    )}
                </button>
            </div>

            {error && (
                <p className="mt-0.5 text-[10.5px] font-medium text-red-500 leading-tight">
                    {error}
                </p>
            )}
        </div>
    );
}

function RequirementItem({ valid, text }) {
    return (
        <div
            className={`
                flex
                h-7.5
                sm:h-8
                items-center
                gap-1.5
                rounded-md
                border
                px-2
                text-[10.5px]
                sm:text-[11px]
                font-medium
                transition-all
                duration-150
                ${
                    valid
                        ? "border-emerald-200 bg-emerald-50/80 text-emerald-800 shadow-2xs"
                        : "border-slate-200/80 bg-white text-slate-500"
                }
            `}
        >
            <CheckCircle2
                size={12}
                className={`shrink-0 transition-colors ${
                    valid ? "text-emerald-600" : "text-slate-300"
                }`}
            />

            <span className="truncate">
                {text}
            </span>
        </div>
    );
}