"use client";

import Link from "next/link";
import { SearchX, ArrowLeft } from "lucide-react";

export default function JobNotFound() {

    return (

        <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">

            <div className="max-w-lg w-full rounded-3xl bg-white shadow-xl border p-10 text-center">

                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-50">

                    <SearchX
                        size={48}
                        className="text-blue-600"
                    />

                </div>

                <h1 className="mt-8 text-3xl font-bold text-slate-800">

                    Job Not Found

                </h1>

                <p className="mt-4 text-slate-500 leading-7">

                    The job you are looking for doesn't exist,
                    has been removed, or is no longer available.

                </p>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                    <button

                        onClick={() => history.back()}

                        className="flex-1 rounded-xl border px-5 py-3 font-semibold hover:bg-slate-100 transition"

                    >

                        <span className="flex items-center justify-center gap-2">

                            <ArrowLeft size={18} />

                            Go Back

                        </span>

                    </button>

                    <Link

                        href="/candidate/jobs"

                        className="flex-1 rounded-xl bg-blue-600 px-5 py-3 text-center font-semibold text-white hover:bg-blue-700 transition"

                    >

                        Browse Jobs

                    </Link>

                </div>

            </div>

        </div>

    );

}