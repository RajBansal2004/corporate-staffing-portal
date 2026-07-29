"use client";

import CandidateRow from "./CandidateRow";

export default function CandidateTable({

    candidates = [],

    onView,

    onEdit,

    onDelete,

}) {

    return (

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="overflow-x-auto">

                <table className="min-w-full">

                    <thead className="bg-slate-50">

                        <tr>

                            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-600">

                                Candidate

                            </th>

                            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-600">

                                Qualification

                            </th>

                            <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-600">

                                Experience

                            </th>

                            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-600">

                                Location

                            </th>

                            <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-600">

                                Expected Salary

                            </th>

                            <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-600">

                                Status

                            </th>

                            <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-600">

                                Resume

                            </th>

                            <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-600">

                                Actions

                            </th>

                        </tr>

                    </thead>

                    <tbody className="divide-y divide-slate-200 bg-white">

                        {

                            candidates.map(candidate => (

                                <CandidateRow

                                    key={candidate._id}

                                    candidate={candidate}

                                    onView={onView}

                                    onEdit={onEdit}

                                    onDelete={onDelete}

                                />

                            ))

                        }

                    </tbody>

                </table>

            </div>

            {

                candidates.length === 0 && (

                    <div className="flex flex-col items-center justify-center py-16">

                        <img

                            src="/empty-state.svg"

                            alt="No Data"

                            className="mb-5 h-40"

                        />

                        <h3 className="text-xl font-bold text-slate-700">

                            No Candidates Found

                        </h3>

                        <p className="mt-2 text-slate-500">

                            No candidate records available.

                        </p>

                    </div>

                )

            }

        </div>

    );

}