"use client";

export default function InfoRow({
    label,
    value
}) {

    return (

        <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:bg-white hover:shadow-sm">

            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">

                {label}

            </p>

            <p className="mt-2 break-words text-sm font-semibold text-slate-800">

                {value || "-"}

            </p>

        </div>

    );

}