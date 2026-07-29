"use client";

import JobRow from "./JobRow";

export default function JobTable({

    jobs,
    onView,
    onEdit,
    onDelete,

}) {

    return (

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">

            <table className="min-w-[1200px] w-full">

                <thead className="bg-slate-50">

                    <tr className="text-sm font-semibold text-slate-700">

                        <th className="w-[26%] px-4 py-4 text-left">
                            Job
                        </th>

                        <th className="w-[18%] px-4 py-4 text-left">
                            Location
                        </th>

                        <th className="w-[15%] px-4 py-4 text-center">
                            Experience
                        </th>

                        <th className="w-[16%] px-4 py-4 text-center">
                            Salary
                        </th>

                        <th className="w-[10%] px-4 py-4 text-center">
                            Vacancy
                        </th>

                        <th className="w-[8%] px-4 py-4 text-center">
                            Status
                        </th>

                        <th className="w-[7%] px-4 py-4 text-center">
                            Action
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {

                        jobs.length > 0 ? (

                            jobs.map((job) => (

                                <JobRow

                                    key={job._id}

                                    job={job}

                                    onView={onView}

                                    onEdit={onEdit}

                                    onDelete={onDelete}

                                />

                            ))

                        ) : (

                            <tr>

                                <td

                                    colSpan={7}

                                    className="px-6 py-20 text-center text-slate-500"

                                >

                                    <div className="flex flex-col items-center">

                                        <h3 className="text-lg font-semibold">

                                            No Jobs Found

                                        </h3>

                                        <p className="mt-2 text-sm">

                                            Create your first job opening.

                                        </p>

                                    </div>

                                </td>

                            </tr>

                        )

                    }

                </tbody>

            </table>

        </div>

    );

}