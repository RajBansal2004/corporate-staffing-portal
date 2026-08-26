"use client";

function Skeleton({ className = "" }) {
    return (
        <div
            className={`
                animate-pulse
                rounded-xl
                bg-slate-200/70
                ${className}
            `}
        />
    );
}

export default function AttendanceSkeleton() {
    return (
        <div className="space-y-6">
            {/* Header Skeleton */}
            <div className="overflow-hidden rounded-2xl sm:rounded-[20px] border border-slate-200/80 bg-white p-5 sm:p-6 lg:p-7 shadow-xs">
                <Skeleton className="h-5 w-32 mb-3 rounded-full" />
                <Skeleton className="h-9 w-64 mb-2" />
                <Skeleton className="h-4 w-80 max-w-full" />

                <div className="flex flex-wrap gap-3 mt-6">
                    <Skeleton className="h-16 w-28 rounded-xl" />
                    <Skeleton className="h-16 w-28 rounded-xl" />
                    <Skeleton className="h-16 w-28 rounded-xl" />
                    <Skeleton className="h-11 w-32 rounded-xl" />
                </div>
            </div>

            {/* Summary Cards Skeleton */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
                {[1, 2, 3, 4].map((item) => (
                    <div
                        key={item}
                        className="rounded-2xl sm:rounded-[20px] border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex-1">
                                <Skeleton className="h-3.5 w-24 mb-3" />
                                <Skeleton className="h-8 w-16" />
                            </div>
                            <Skeleton className="w-12 h-12 rounded-xl" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Toolbar Skeleton */}
            <div className="rounded-2xl sm:rounded-[20px] border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs">
                <div className="flex flex-col xl:flex-row gap-3.5 justify-between">
                    <div className="flex flex-1 flex-col md:flex-row gap-3">
                        <Skeleton className="h-11 flex-1 rounded-xl" />
                        <Skeleton className="h-11 w-44 rounded-xl" />
                        <Skeleton className="h-11 w-44 rounded-xl" />
                    </div>
                    <div className="flex gap-2.5">
                        <Skeleton className="h-11 w-24 rounded-xl" />
                        <Skeleton className="h-11 w-28 rounded-xl" />
                    </div>
                </div>
            </div>

            {/* Table Skeleton */}
            <div className="overflow-hidden rounded-2xl sm:rounded-[20px] border border-slate-200/80 bg-white shadow-xs">
                <div className="border-b border-slate-100 bg-slate-50/60 px-5 sm:px-6 py-4 flex justify-between items-center">
                    <div>
                        <Skeleton className="h-5 w-44 mb-1.5" />
                        <Skeleton className="h-3.5 w-56" />
                    </div>
                    <Skeleton className="h-6 w-24 rounded-full" />
                </div>

                <div className="divide-y divide-slate-100/90">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-between px-6 py-4 gap-4"
                        >
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-4 w-36" />
                            <Skeleton className="h-4 w-28" />
                            <Skeleton className="h-6 w-16 rounded-full" />
                            <Skeleton className="h-4 w-16" />
                            <Skeleton className="h-4 w-16" />
                            <Skeleton className="h-6 w-20 rounded-full" />
                            <Skeleton className="h-8 w-8 rounded-xl" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}