"use client";

export default function Section({
    title,
    children
}) {

    return (

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b bg-slate-50 px-6 py-5">

                <h2 className="text-lg font-bold text-slate-800">

                    {title}

                </h2>

            </div>

            <div className="p-6">

                {children}

            </div>

        </div>

    );

}