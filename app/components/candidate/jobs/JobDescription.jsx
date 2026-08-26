"use client";

export default function JobDescription({ job }) {

    return (

        <div className="space-y-8">

            <Section

                title="Job Description"

                text={job.description}

            />

            <Section

                title="Responsibilities"

                text={job.responsibilities}

            />

            <Section

                title="Requirements"

                text={job.requirements}

            />

            <Section

                title="Benefits"

                text={job.benefits}

            />

        </div>

    );

}

function Section({ title, text }) {

    return (

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">

            <h2 className="mb-4 text-xl font-semibold">

                {title}

            </h2>

            <div className="whitespace-pre-line leading-8 text-slate-600">

                {text || "Not Available"}

            </div>

        </div>

    );

}