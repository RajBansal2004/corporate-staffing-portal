"use client";

export default function OfferSkeleton() {

    return (

        <div className="space-y-6 animate-pulse">

            <div className="h-52 rounded-3xl bg-slate-200" />

            <div className="grid gap-6 md:grid-cols-2">

                {

                    [...Array(4)].map((_, i) => (

                        <div

                            key={i}

                            className="rounded-2xl border border-slate-200/60 bg-white p-6 shadow-xs"

                        >

                            <div className="h-6 w-32 rounded bg-slate-200" />

                            <div className="mt-6 h-4 rounded bg-slate-200" />

                            <div className="mt-3 h-4 w-3/4 rounded bg-slate-200" />

                            <div className="mt-8 h-10 rounded bg-slate-200" />

                        </div>

                    ))

                }

            </div>

        </div>

    );

}