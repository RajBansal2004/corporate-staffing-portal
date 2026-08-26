"use client";

export default function InfoRow({
    label,
    value,
    className = ""
}) {
    return (
        <div className={`rounded-xl border border-slate-100/90 bg-slate-50/50 p-3 sm:p-3.5 transition-all duration-200 hover:bg-[#EEF4FF]/30 hover:border-blue-100 ${className}`}>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {label}
            </p>

            <p className="mt-1 break-words text-sm font-bold text-[#0B2A66] leading-snug">
                {value || "-"}
            </p>
        </div>
    );
}