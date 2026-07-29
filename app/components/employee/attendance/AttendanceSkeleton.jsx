"use client";

function Skeleton({ className = "" }) {
    return (
        <div
            className={`
                animate-pulse
                rounded-xl
                bg-slate-200
                ${className}
            `}
        />
    );
}

export default function AttendanceSkeleton() {
    return (
        <div className="space-y-6">

            {/* Hero */}

            <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-8">

                <Skeleton className="h-6 w-40 mb-4" />

                <Skeleton className="h-10 w-72 mb-4" />

                <Skeleton className="h-4 w-full max-w-xl" />

                <Skeleton className="h-4 w-80 mt-2" />

                <div className="grid grid-cols-3 gap-4 mt-8">

                    <Skeleton className="h-24" />

                    <Skeleton className="h-24" />

                    <Skeleton className="h-24" />

                </div>

            </div>

            {/* Summary Cards */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                {[1, 2, 3, 4].map((item) => (

                    <div
                        key={item}
                        className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
                    >

                        <div className="flex justify-between">

                            <div className="flex-1">

                                <Skeleton className="h-4 w-24 mb-4" />

                                <Skeleton className="h-10 w-20" />

                            </div>

                            <Skeleton className="w-14 h-14 rounded-2xl" />

                        </div>

                    </div>

                ))}

            </div>

            {/* Toolbar */}

            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">

                <div className="flex flex-col lg:flex-row gap-4 justify-between">

                    <div className="flex flex-1 gap-4">

                        <Skeleton className="h-12 flex-1" />

                        <Skeleton className="h-12 w-44" />

                        <Skeleton className="h-12 w-44" />

                    </div>

                    <div className="flex gap-3">

                        <Skeleton className="h-12 w-28" />

                        <Skeleton className="h-12 w-32" />

                    </div>

                </div>

            </div>

            {/* Table */}

            <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">

                <div className="border-b p-5">

                    <Skeleton className="h-5 w-56 mb-3" />

                    <Skeleton className="h-4 w-72" />

                </div>

                <div className="divide-y">

                    {Array.from({ length: 8 }).map((_, index) => (

                        <div
                            key={index}
                            className="
                                grid
                                grid-cols-10
                                gap-4
                                px-6
                                py-5
                                items-center
                            "
                        >

                            <Skeleton className="h-5 w-24" />

                            <Skeleton className="h-5 w-28" />

                            <Skeleton className="h-5 w-28" />

                            <Skeleton className="h-5 w-20" />

                            <Skeleton className="h-5 w-16" />

                            <Skeleton className="h-5 w-16" />

                            <Skeleton className="h-5 w-20" />

                            <Skeleton className="h-5 w-20" />

                            <Skeleton className="h-8 w-24 rounded-full" />

                            <Skeleton className="w-10 h-10 rounded-xl" />

                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
}