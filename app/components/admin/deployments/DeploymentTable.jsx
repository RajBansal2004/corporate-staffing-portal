"use client";

import DeploymentRow from "./DeploymentRow";

export default function DeploymentTable({
    deployments = [],
    onView,
    onEdit,
    onTransfer,
    onRelieve,
    onComplete,
    onDelete,
}) {
    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="overflow-x-auto">

                <table className="w-full min-w-[1700px] border-collapse">

                    <thead className="bg-slate-50">

                        <tr className="border-b border-slate-200">

                            <th className="w-[220px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Deployment
                            </th>

                            <th className="w-[220px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Employee
                            </th>

                            <th className="w-[220px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Client
                            </th>

                            <th className="w-[220px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Site
                            </th>

                            <th className="w-[180px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Designation
                            </th>

                            <th className="w-[140px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Shift
                            </th>

                            <th className="w-[140px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Salary
                            </th>

                            <th className="w-[160px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Contract End
                            </th>

                            <th className="w-[140px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Status
                            </th>

                            <th className="w-[180px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody className="divide-y divide-slate-100 bg-white">

                        {deployments.length > 0 ? (

                            deployments.map((deployment) => (

                                <DeploymentRow
                                    key={deployment._id}
                                    deployment={deployment}
                                    onView={onView}
                                    onEdit={onEdit}
                                    onTransfer={onTransfer}
                                    onRelieve={onRelieve}
                                    onComplete={onComplete}
                                    onDelete={onDelete}
                                />

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan={10}
                                    className="px-6 py-16 text-center text-sm text-slate-500"
                                >
                                    No deployment records found.
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}