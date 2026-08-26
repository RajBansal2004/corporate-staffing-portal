"use client";

export default function JobSkeleton() {

    return (

        <div className="animate-pulse rounded-2xl border border-slate-200/60 bg-white p-6 shadow-xs">

            <div className="h-7 w-56 rounded bg-slate-200"/>

            <div className="mt-4 h-4 w-40 rounded bg-slate-200"/>

            <div className="mt-6 flex gap-3">

                <div className="h-8 w-24 rounded-full bg-slate-200"/>

                <div className="h-8 w-24 rounded-full bg-slate-200"/>

                <div className="h-8 w-24 rounded-full bg-slate-200"/>

            </div>

            <div className="mt-8 h-11 w-36 rounded-xl bg-slate-200"/>

        </div>

    );

}