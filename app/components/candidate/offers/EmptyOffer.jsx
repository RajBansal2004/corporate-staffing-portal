"use client";

import Link from "next/link";

import {

    BriefcaseBusiness

} from "lucide-react";

export default function EmptyOffer() {

    return (

        <div
            className="
                rounded-2xl
                border
                border-slate-200/80
                bg-white
                p-12
                sm:p-16
                text-center
                shadow-xs
            "
        >
            <div
                className="
                    mx-auto
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-[#EEF4FF]
                    border
                    border-[#0D3B8E]/15
                    text-[#0D3B8E]
                    shadow-2xs
                "
            >
                <BriefcaseBusiness
                    size={32}
                    className="text-[#0D3B8E]"
                />
            </div>

            <h2 className="mt-5 text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                No Offers Found
            </h2>

            <p className="mx-auto mt-2 max-w-md text-xs sm:text-sm text-slate-500 font-medium">
                You don't have any offers at the moment. Once HR sends an offer, it will appear here.
            </p>

            <Link
                href="/candidate/jobs"
                className="
                    mt-6
                    inline-flex
                    items-center
                    rounded-xl
                    bg-[#0D3B8E]
                    hover:bg-[#092B6B]
                    px-5
                    py-2.5
                    text-xs
                    sm:text-sm
                    font-semibold
                    text-white
                    shadow-2xs
                    transition-all
                "
            >
                Browse Jobs
            </Link>
        </div>

    );

}