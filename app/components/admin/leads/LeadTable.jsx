"use client";

import LeadTableRow from "./LeadTableRow";

export default function LeadTable({
    leads = [],
    loading,
    ...actions
}) {
    if (loading) {
        return (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
                Loading...
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="overflow-x-auto">

                <table className="w-full min-w-[1900px] border-collapse">

                    <thead className="bg-slate-50">

                        <tr className="border-b border-slate-200">

                            <th className="w-[150px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Lead No
                            </th>

                            <th className="w-[260px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Company
                            </th>

                            <th className="w-[240px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Contact
                            </th>

                            <th className="w-[220px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Service
                            </th>

                            <th className="w-[140px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Priority
                            </th>

                            <th className="w-[140px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Status
                            </th>

                            <th className="w-[220px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Executive
                            </th>

                            <th className="w-[180px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Follow Up
                            </th>

                            <th className="w-[350px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody className="divide-y divide-slate-100 bg-white">

                        {leads.length > 0 ? (
                            leads.map((lead) => (
                                <LeadTableRow
                                    key={lead._id}
                                    lead={lead}
                                    {...actions}
                                />
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={9}
                                    className="px-6 py-20 text-center"
                                >
                                    <div className="flex flex-col items-center gap-3">

                                        <div className="text-5xl">
                                            📋
                                        </div>

                                        <h3 className="text-lg font-semibold text-slate-700">
                                            No Leads Found
                                        </h3>

                                        <p className="text-sm text-slate-500">
                                            There are no lead records available.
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