"use client";

export default function Section({
    title,
    children
}) {
    return (
        <div className="overflow-hidden rounded-2xl sm:rounded-[20px] border border-slate-200/80 bg-white shadow-xs h-full flex flex-col">
            <div className="border-b border-slate-100 bg-slate-50/60 px-5 sm:px-6 py-3.5 sm:py-4">
                <h2 className="text-base sm:text-[17px] font-bold text-[#0B2A66] tracking-tight">
                    {title}
                </h2>
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col">
                {children}
            </div>
        </div>
    );
}