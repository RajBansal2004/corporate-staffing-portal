"use client";

import { BriefcaseBusiness } from "lucide-react";

export default function EmptyState() {

    return (

        <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-20 text-center">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">

                <BriefcaseBusiness className="h-10 w-10 text-slate-500"/>

            </div>

            <h2 className="mt-6 text-2xl font-bold">

                No Jobs Found

            </h2>

            <p className="mt-2 text-slate-500">

                Try changing your search or filters.

            </p>

        </div>

    );

}