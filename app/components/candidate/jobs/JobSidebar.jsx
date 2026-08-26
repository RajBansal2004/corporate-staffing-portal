"use client";

export default function JobSidebar({ job }) {

    return (

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">

            <h2 className="mb-6 text-lg font-semibold">

                Job Information

            </h2>

            <Info
                title="Department"
                value={job.department}
            />

            <Info
                title="Location"
                value={job.location}
            />

            <Info
                title="Employment"
                value={job.employmentType}
            />

            <Info
                title="Experience"
                value={`${job.experience?.min} - ${job.experience?.max} Years`}
            />

            <Info
                title="Salary"
                value={`₹ ${job.salary?.min?.toLocaleString()} - ₹ ${job.salary?.max?.toLocaleString()}`}
            />

            <Info
                title="Status"
                value={job.status}
            />

        </div>

    );

}

function Info({ title, value }) {

    return (

        <div className="mb-5">

            <p className="text-sm text-slate-500">

                {title}

            </p>

            <h3 className="font-semibold">

                {value || "-"}

            </h3>

        </div>

    );

}