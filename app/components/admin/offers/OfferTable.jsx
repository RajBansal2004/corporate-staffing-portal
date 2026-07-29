"use client";

import OfferRow from "./OfferRow";

export default function OfferTable({
    offers = [],
    onView,
    onEdit,
    onDelete,
    onSend,
    onUpload,
    onExpire,
}) {
    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="overflow-x-auto">

                <table className="w-full min-w-[1650px] border-collapse">

                    <thead className="bg-slate-50">

                        <tr className="border-b border-slate-200">

                            <th className="w-[180px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Offer No
                            </th>

                            <th className="w-[240px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Candidate
                            </th>

                            <th className="w-[220px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Client
                            </th>

                            <th className="w-[220px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Designation
                            </th>

                            <th className="w-[150px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Salary
                            </th>

                            <th className="w-[180px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Joining Date
                            </th>

                            <th className="w-[140px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Status
                            </th>

                            <th className="w-[380px] px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody className="divide-y divide-slate-100 bg-white">

                        {offers.length > 0 ? (

                            offers.map((offer) => (

                                <OfferRow
                                    key={offer._id}
                                    offer={offer}
                                    onView={onView}
                                    onEdit={onEdit}
                                    onDelete={onDelete}
                                    onSend={onSend}
                                    onUpload={onUpload}
                                    onExpire={onExpire}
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
                                            📄
                                        </div>

                                        <h3 className="text-lg font-semibold text-slate-700">
                                            No Offer Letters Found
                                        </h3>

                                        <p className="text-sm text-slate-500">
                                            Offer letters haven't been generated yet.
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