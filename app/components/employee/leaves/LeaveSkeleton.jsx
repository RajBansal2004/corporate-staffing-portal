"use client";

export default function LeaveSkeleton({

    rows = 8,

}) {

    return (

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">

            {/* Header */}

            <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">

                <div className="grid grid-cols-7 gap-6">

                    {[...Array(7)].map((_, index) => (

                        <div
                            key={index}
                            className="h-4 w-24 animate-pulse rounded bg-slate-200"
                        />

                    ))}

                </div>

            </div>

            {/* Body */}

            <div>

                {[...Array(rows)].map((_, index) => (

                    <div
                        key={index}
                        className="grid grid-cols-7 items-center gap-6 border-b border-slate-100 px-6 py-5"
                    >

                        {/* Checkbox */}

                        <div className="h-5 w-5 animate-pulse rounded bg-slate-200" />

                        {/* Employee */}

                        <div className="flex items-center gap-3">

                            <div className="h-12 w-12 animate-pulse rounded-full bg-slate-200" />

                            <div className="space-y-2">

                                <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />

                                <div className="h-3 w-20 animate-pulse rounded bg-slate-100" />

                            </div>

                        </div>

                        {/* Leave Type */}

                        <div className="h-6 w-24 animate-pulse rounded-full bg-slate-200" />

                        {/* Duration */}

                        <div className="space-y-2">

                            <div className="h-4 w-28 animate-pulse rounded bg-slate-200" />

                            <div className="h-4 w-28 animate-pulse rounded bg-slate-100" />

                        </div>

                        {/* Days */}

                        <div className="h-5 w-10 animate-pulse rounded bg-slate-200" />

                        {/* Status */}

                        <div className="h-8 w-24 animate-pulse rounded-full bg-slate-200" />

                        {/* Actions */}

                        <div className="flex gap-2">

                            <div className="h-10 w-10 animate-pulse rounded-xl bg-slate-200" />

                            <div className="h-10 w-10 animate-pulse rounded-xl bg-slate-200" />

                            <div className="h-10 w-10 animate-pulse rounded-xl bg-slate-200" />

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

}