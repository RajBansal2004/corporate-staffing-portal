"use client";

import JoiningRow from "./JoiningRow";

export default function JoiningTable({
    joinings = [],
    onView,
    onApprove,
    onUpload,
    onDelete,
}) {
    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="overflow-x-auto">

                <table className="w-full min-w-[1700px] border-collapse">

                    <thead className="bg-slate-50">

                        <tr className="border-b border-slate-200">

                            <th className="w-[240px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Candidate
                            </th>

                            <th className="w-[220px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Client
                            </th>

                            <th className="w-[220px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Designation
                            </th>

                            <th className="w-[180px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Joining Date
                            </th>

                            <th className="w-[220px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Reporting Manager
                            </th>

                            <th className="w-[160px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Employee Code
                            </th>

                            <th className="w-[140px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Status
                            </th>

                            <th className="w-[320px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody className="divide-y divide-slate-100 bg-white">

                        {joinings.length > 0 ? (

                            joinings.map((joining) => (
                                <JoiningRow
                                    key={joining._id}
                                    joining={joining}
                                    onView={onView}
                                    onApprove={onApprove}
                                    onUpload={onUpload}
                                    onDelete={onDelete}
                                />
                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan={8}
                                    className="px-6 py-16 text-center"
                                >

                                    <div className="flex flex-col items-center gap-3">

                                        <div className="text-5xl">
                                            👨‍💼
                                        </div>

                                        <h3 className="text-lg font-semibold text-slate-700">
                                            No Joining Records Found
                                        </h3>

                                        <p className="text-sm text-slate-500">
                                            There are no employee joining records available.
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