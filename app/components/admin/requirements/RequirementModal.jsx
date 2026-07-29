"use client";

import { X } from "lucide-react";

import RequirementForm from "./RequirementForm";

export default function RequirementModal({

    open,

    onClose,

    onSubmit,

    loading,

    defaultValues,

    title = "Create Requirement",

}) {

    if (!open) return null;

    return (

        <div
            className="
            fixed
            inset-0
            z-[999]
            flex
            items-center
            justify-center
            bg-black/40
            backdrop-blur-sm
            p-4
            "
        >

            <div
                className="
                relative
                w-full
                max-w-6xl
                overflow-hidden
                rounded-3xl
                bg-white
                shadow-2xl
                "
            >

                {/* Header */}

                <div
                    className="
                    flex
                    items-center
                    justify-between
                    border-b
                    px-6
                    py-5
                    "
                >

                    <div>

                        <h2
                            className="
                            text-2xl
                            font-bold
                            text-[#0D3B8E]
                            "
                        >

                            {title}

                        </h2>

                        <p className="mt-1 text-sm text-slate-500">

                            Fill the requirement information below.

                        </p>

                    </div>

                    <button

                        onClick={onClose}

                        className="
                        rounded-xl
                        p-2
                        transition
                        hover:bg-slate-100
                        "

                    >

                        <X size={22} />

                    </button>

                </div>

                {/* Body */}

                <div
                    className="
                    max-h-[80vh]
                    overflow-y-auto
                    "
                >

                    <RequirementForm

                        defaultValues={defaultValues}

                        onSubmit={onSubmit}

                        loading={loading}

                    />

                </div>

            </div>

        </div>

    );

}