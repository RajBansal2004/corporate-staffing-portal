"use client";

export default function InfoCard({
    title,
    value
}) {

    return (

        <div className="rounded-2xl border bg-white p-5 shadow-sm hover:shadow-md duration-300">

            <p className="text-xs uppercase tracking-wide text-slate-500">

                {title}

            </p>

            <h3 className="mt-3 text-lg font-semibold text-slate-800 break-words">

                {value || "-"}

            </h3>

        </div>

    );

}