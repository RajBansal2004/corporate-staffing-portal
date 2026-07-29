"use client";

import { useRouter } from "next/navigation";
import RequirementRow from "./RequirementRow";

export default function RequirementTable({
    requirements = [],
    onView,
    onEdit,
    onAssign,
    onDelete,
}) {
    const router = useRouter();

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[1650px] border-collapse">

                    <thead className="bg-slate-50">
                        <tr className="border-b border-slate-200">

                            <th className="w-[260px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Requirement
                            </th>

                            <th className="w-[220px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Client
                            </th>

                            <th className="w-[170px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Service
                            </th>

                            <th className="w-[100px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Required
                            </th>

                            <th className="w-[100px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Filled
                            </th>

                            <th className="w-[100px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Pending
                            </th>

                            <th className="w-[220px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Recruiter
                            </th>

                            <th className="w-[120px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Priority
                            </th>

                            <th className="w-[140px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Status
                            </th>

                            <th className="w-[100px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Assign
                            </th>

                            <th className="w-[130px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Actions
                            </th>

                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100 bg-white">

                        {requirements.length > 0 ? (

                            requirements.map((requirement) => (

                                <RequirementRow
                                    key={requirement._id}
                                    requirement={requirement}
                                    onView={() =>
                                        router.push(
                                            `/admin/requirements/${requirement._id}`
                                        )
                                    }
                                    onEdit={onEdit}
                                    onAssign={onAssign}
                                    onDelete={onDelete}
                                />

                            ))

                        ) : (

                            <tr>
                                <td
                                    colSpan={11}
                                    className="px-6 py-16 text-center text-sm text-slate-500"
                                >
                                    No requirements found.
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>
            </div>
        </div>
    );
}