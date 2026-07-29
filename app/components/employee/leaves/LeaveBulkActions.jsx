"use client";

import {
    CheckCircle2,
    Trash2,
    X,
} from "lucide-react";

export default function LeaveBulkActions({

    selectedCount = 0,

    onApprove,

    onReject,

    onClear,

}) {

    if (!selectedCount) return null;

    return (

        <div
            className="
                sticky
                top-4
                z-20
                flex
                flex-col
                gap-4
                rounded-2xl
                border
                border-blue-100
                bg-gradient-to-r
                from-[#0D3B8E]
                to-[#1E4FAE]
                p-5
                shadow-xl
                lg:flex-row
                lg:items-center
                lg:justify-between
            "
        >

            {/* Left */}

            <div className="flex items-center gap-4">

                <div
                    className="
                        flex
                        h-12
                        w-12
                        items-center
                        justify-center
                        rounded-xl
                        bg-white/15
                    "
                >

                    <CheckCircle2
                        size={24}
                        className="text-white"
                    />

                </div>

                <div>

                    <h3 className="text-lg font-semibold text-white">

                        {selectedCount} Leave Request
                        {selectedCount > 1 ? "s" : ""} Selected

                    </h3>

                    <p className="mt-1 text-sm text-blue-100">

                        Perform bulk actions on selected leave requests.

                    </p>

                </div>

            </div>

            {/* Right */}

            <div className="flex flex-wrap items-center gap-3">

                {/* Approve */}

                <button
                    onClick={onApprove}
                    className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-xl
                        bg-green-500
                        px-5
                        py-3
                        text-sm
                        font-semibold
                        text-white
                        transition-all
                        duration-200
                        hover:bg-green-600
                        active:scale-95
                    "
                >

                    <CheckCircle2 size={18} />

                    Bulk Approve

                </button>

                {/* Reject */}

                <button
                    onClick={onReject}
                    className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-xl
                        bg-red-500
                        px-5
                        py-3
                        text-sm
                        font-semibold
                        text-white
                        transition-all
                        duration-200
                        hover:bg-red-600
                        active:scale-95
                    "
                >

                    <Trash2 size={18} />

                    Bulk Reject

                </button>

                {/* Clear */}

                <button
                    onClick={onClear}
                    className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-xl
                        border
                        border-white/30
                        bg-white/10
                        px-5
                        py-3
                        text-sm
                        font-semibold
                        text-white
                        backdrop-blur-sm
                        transition-all
                        duration-200
                        hover:bg-white/20
                        active:scale-95
                    "
                >

                    <X size={18} />

                    Clear Selection

                </button>

            </div>

        </div>

    );

}