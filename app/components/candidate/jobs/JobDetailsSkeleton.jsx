"use client";

export default function JobDetailsSkeleton() {

    return (

        <div className="min-h-screen bg-slate-50 animate-pulse">

            <div className="mx-auto max-w-7xl px-4 py-8">

                {/* Back Button */}

                <div className="mb-6 h-10 w-36 rounded-xl bg-slate-200" />

                {/* Hero */}

                <div className="rounded-3xl bg-slate-200 p-8">

                    <div className="h-6 w-28 rounded bg-slate-300" />

                    <div className="mt-5 h-10 w-96 rounded bg-slate-300" />

                    <div className="mt-8 flex flex-wrap gap-4">

                        <div className="h-5 w-28 rounded bg-slate-300" />

                        <div className="h-5 w-28 rounded bg-slate-300" />

                        <div className="h-5 w-28 rounded bg-slate-300" />

                        <div className="h-5 w-28 rounded bg-slate-300" />

                    </div>

                </div>

                {/* Body */}

                <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">

                    {/* Left */}

                    <div className="space-y-6 lg:col-span-2">

                        {[1,2,3,4].map((item)=>(

                            <div

                                key={item}

                                className="rounded-2xl bg-white p-6"

                            >

                                <div className="mb-5 h-7 w-52 rounded bg-slate-200" />

                                <div className="space-y-3">

                                    <div className="h-4 rounded bg-slate-200" />

                                    <div className="h-4 rounded bg-slate-200" />

                                    <div className="h-4 w-11/12 rounded bg-slate-200" />

                                    <div className="h-4 w-10/12 rounded bg-slate-200" />

                                    <div className="h-4 w-8/12 rounded bg-slate-200" />

                                </div>

                            </div>

                        ))}

                    </div>

                    {/* Sidebar */}

                    <div className="space-y-6">

                        <div className="rounded-2xl bg-white p-6">

                            <div className="mb-5 h-7 w-36 rounded bg-slate-200" />

                            {[1,2,3,4,5,6].map((item)=>(

                                <div

                                    key={item}

                                    className="mb-5"

                                >

                                    <div className="mb-2 h-3 w-24 rounded bg-slate-200" />

                                    <div className="h-5 w-36 rounded bg-slate-300" />

                                </div>

                            ))}

                        </div>

                        <div className="rounded-2xl bg-white p-6">

                            <div className="mb-5 h-7 w-44 rounded bg-slate-200" />

                            <div className="mb-3 h-4 rounded bg-slate-200" />

                            <div className="mb-3 h-4 rounded bg-slate-200" />

                            <div className="mb-5 h-4 w-10/12 rounded bg-slate-200" />

                            <div className="h-12 rounded-xl bg-slate-300" />

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}