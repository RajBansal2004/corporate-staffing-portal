"use client";

import InterviewRow from "./InterviewRow";

export default function InterviewTable({
    interviews = [],
    onView,
    onReschedule,
    onComplete,
    onNextRound,
    onSelect,
    onReject,
    onDelete,
}) {
    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="overflow-x-auto">

                <table className="w-full min-w-[1650px] border-collapse">

                    <thead className="bg-slate-50">

                        <tr className="border-b border-slate-200">

                            <th className="w-[250px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Candidate
                            </th>

                            <th className="w-[220px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Client
                            </th>

                            <th className="w-[240px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Requirement
                            </th>

                            <th className="w-[180px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Interview Date
                            </th>

                            <th className="w-[120px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Mode
                            </th>

                            <th className="w-[120px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Round
                            </th>

                            <th className="w-[220px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Interviewer
                            </th>

                            <th className="w-[140px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Status
                            </th>

                            <th className="w-[220px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody className="divide-y divide-slate-100 bg-white">

                        {interviews.length > 0 ? (

                            interviews.map((interview) => (

                                <InterviewRow
                                    key={interview._id}
                                    interview={interview}
                                    onView={onView}
                                    onReschedule={onReschedule}
                                    onComplete={onComplete}
                                    onNextRound={onNextRound}
                                    onSelect={onSelect}
                                    onReject={onReject}
                                    onDelete={onDelete}
                                />

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan={9}
                                    className="px-6 py-16 text-center"
                                >

                                    <div className="flex flex-col items-center gap-3">

                                        <div className="text-5xl">
                                            📅
                                        </div>

                                        <h3 className="text-lg font-semibold text-slate-700">
                                            No Interviews Found
                                        </h3>

                                        <p className="text-sm text-slate-500">
                                            No interview records are available.
                                        </p>

                                    </div>

                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}