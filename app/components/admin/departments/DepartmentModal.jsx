"use client";

import { X } from "lucide-react";
import DepartmentForm from "./DepartmentForm";

export default function DepartmentModal({
    open,
    onClose,
    onSubmit,
    loading = false,
    defaultValues = null,
    title = "Add Department",
}) {

    if (!open) {
        return null;
    }


    return (

        <div
            className="
                fixed
                inset-0
                z-50
                flex
                items-center
                justify-center
                bg-slate-950/45
                p-3
                backdrop-blur-[2px]
                sm:p-5
            "
        >

            <div
                className="
                    flex
                    max-h-[92vh]
                    w-full
                    max-w-4xl
                    flex-col
                    overflow-hidden
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    shadow-[0_20px_60px_rgba(15,23,42,0.18)]
                "
            >

                {/* Header */}

                <div
                    className="
                        flex
                        shrink-0
                        items-center
                        justify-between
                        gap-4
                        border-b
                        border-slate-100
                        bg-white
                        px-5
                        py-4
                        sm:px-6
                    "
                >

                    <div className="min-w-0">

                        <h2
                            className="
                                truncate
                                text-lg
                                font-bold
                                tracking-tight
                                text-[#072352]
                                sm:text-xl
                            "
                        >
                            {title}
                        </h2>


                        <p
                            className="
                                mt-0.5
                                text-xs
                                text-slate-500
                                sm:text-sm
                            "
                        >
                            {defaultValues
                                ? "Update department information."
                                : "Add a new company department."
                            }
                        </p>

                    </div>


                    <button
                        type="button"
                        disabled={loading}
                        onClick={onClose}
                        aria-label="Close"
                        className="
                            flex
                            h-9
                            w-9
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            border
                            border-slate-200
                            bg-slate-50
                            text-slate-500
                            transition
                            hover:bg-slate-100
                            hover:text-slate-800
                            disabled:cursor-not-allowed
                            disabled:opacity-50
                        "
                    >

                        <X size={18} />

                    </button>

                </div>


                {/* Body */}

                <div
                    className="
                        min-h-0
                        flex-1
                        overflow-y-auto
                        px-4
                        py-5
                        sm:px-6
                        sm:py-6
                    "
                >

                    <DepartmentForm

                        loading={
                            Boolean(loading)
                        }

                        defaultValues={
                            defaultValues
                        }

                        onSubmit={
                            onSubmit
                        }

                        onCancel={
                            onClose
                        }

                    />

                </div>

            </div>

        </div>

    );

}