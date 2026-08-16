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
        <>
    <div className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-[0_2px_16px_rgba(15,23,42,0.04)]">

            {/* Header */}

            <div className="border-b border-slate-200/70 px-8 py-6">

                <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EEF4FF] to-[#DCE8FF]">

                        <ShieldCheck size={20} className="text-[#0D3B8E]" />

                    </div>

                    <div>

                        <h2 className="text-lg font-bold tracking-tight text-slate-900">

                            Change Password

                        </h2>

                        <p className="mt-0.5 text-sm text-slate-500">

                            Create a strong password to keep your account secure.

                        </p>

                    </div>

                </div>

            </div>

            {/* Body */}

            <form

                onSubmit={handleSubmit(onSubmit)}

                className="space-y-8 p-8"

            >

                <PasswordInput

                    label="Current Password"

                    placeholder="Enter current password"

                    register={register("currentPassword")}

                    error={errors.currentPassword?.message}

                    show={showCurrent}

                    setShow={setShowCurrent}

                />

                <PasswordInput

                    label="New Password"

                    placeholder="Enter new password"

                    register={register("newPassword")}

                    error={errors.newPassword?.message}

                    show={showNew}

                    setShow={setShowNew}

                />

                <PasswordInput

                    label="Confirm Password"

                    placeholder="Confirm new password"

                    register={register("confirmPassword")}

                    error={errors.confirmPassword?.message}

                    show={showConfirm}

                    setShow={setShowConfirm}

                />

                {/* Password Rules */}

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">

                    <h3 className="mb-5 text-lg font-semibold text-slate-800">

                        Password Requirements

                    </h3>

                    <div className="grid gap-3 sm:grid-cols-2">

                        <RuleItem
                            valid={rules.length}
                            text="Minimum 8 characters"
                        />

                        <RuleItem
                            valid={rules.upper}
                            text="One uppercase letter"
                        />

                        <RuleItem
                            valid={rules.lower}
                            text="One lowercase letter"
                        />

                        <RuleItem
                            valid={rules.number}
                            text="One number"
                        />

                        <RuleItem
                            valid={rules.special}
                            text="One special character"
                        />

                    </div>

                </div>

                <button

                    type="submit"

                    disabled={loading}

                    className="
                    flex
                    h-14
                    w-full
                    items-center
                    justify-center
                    gap-3
                    rounded-xl
                    bg-[#0D3B8E]
                    text-lg
                    font-semibold
                    text-white
                    transition-all
                    duration-300
                    hover:bg-[#082F74]
                    hover:shadow-lg
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                    "

                >

                    {

                        loading &&

                        <Loader2

                            size={20}

                            className="animate-spin"

                        />

                    }

                    {

                        loading

                            ?

                            "Changing Password..."

                            :

                            "Change Password"

                    }

                </button>

            </form>

    </div>

</>

);
}
function PasswordInput({

    label,

    placeholder,

    register,

    error,

    show,

    setShow

}) {

    return (

        <div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">

                {label}

            </label>

            <div className="relative">

                <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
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
                        h-12
                        w-full
                        rounded-xl
                        border
                        bg-white
                        pl-11
                        pr-12
                        outline-none
                        transition-all
                        duration-200
                        ${
                            error
                                ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100"
                                : "border-slate-300 focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10"
                        }
                    `}

                />

                <button

                    type="button"

                    onClick={() => setShow(!show)}

                    className="
                        absolute
                        right-4
                        top-1/2
                        -translate-y-1/2
                        text-slate-500
                        transition
                        hover:text-[#0D3B8E]
                    "

                >

                    {

                        show

                            ?

                            <EyeOff size={18} />

                            :

                            <Eye size={18} />

                    }

                </button>

            </div>

            {

                error && (

                    <p className="mt-2 text-sm text-red-500">

                        {error}

                    </p>

                )

            }

        </div>

    );

}

function RuleItem({

    valid,

    text

}) {

    return (

        <div

            className={`
                flex
                items-center
                gap-2
                rounded-lg
                border
                px-3
                py-2
                transition-all
                ${
                    valid
                        ? "border-green-200 bg-green-50 text-green-700"
                        : "border-slate-200 bg-white text-slate-500"
                }
            `}

        >

            {

                valid

                    ?

                    <CheckCircle2 size={18} />

                    :

                    <XCircle size={18} />

            }

            <span className="text-sm font-medium">

                {text}

            </span>

        </div>

    );

}