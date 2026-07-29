"use client";

import Link from "next/link";

import {

    BriefcaseBusiness

} from "lucide-react";

export default function EmptyOffer() {

    return (

        <div
            className="
                rounded-3xl
                border
                bg-white
                py-20
                text-center
                shadow-sm
            "
        >

            <div
                className="
                    mx-auto
                    flex
                    h-20
                    w-20
                    items-center
                    justify-center
                    rounded-full
                    bg-blue-100
                "
            >

                <BriefcaseBusiness
                    size={40}
                    className="text-blue-600"
                />

            </div>

            <h2 className="mt-6 text-3xl font-bold">

                No Offers Found

            </h2>

            <p className="mx-auto mt-4 max-w-lg text-slate-500">

                You don't have any offers at the moment.
                Once HR sends an offer, it will appear here.

            </p>

            <Link

                href="/candidate/jobs"

                className="
                    mt-8
                    inline-flex
                    rounded-xl
                    bg-blue-600
                    px-6
                    py-3
                    font-semibold
                    text-white
                    transition
                    hover:bg-blue-700
                "

            >

                Browse Jobs

            </Link>

        </div>

    );

}