"use client";

import ApplicationRow from "./ApplicationRow";

export default function ApplicationTable({

    applications,

    onView,

    onEdit,

    onDelete,

    onStatus,

    onInterview,

    onFeedback,

    onOffer,

    onJoin,

}) {

    return (

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="overflow-x-auto">

                <table className="min-w-[1650px] w-full">

                    <thead className="sticky top-0 z-10 bg-slate-50">

                        <tr className="border-b border-slate-200">

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">

                                Candidate

                            </th>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">

                                Applied Job

                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">

                                Resume

                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">

                                Applied Date

                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">

                                Interview

                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">

                                Status

                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600">

                                Actions

                            </th>

                        </tr>

                    </thead>

                    <tbody className="divide-y divide-slate-100">

                        {

                            applications.length > 0

                                ?

                                applications.map(application => (

                                    <ApplicationRow

                                        key={application._id}

                                        application={application}

                                        onView={onView}

                                        onEdit={onEdit}

                                        onDelete={onDelete}

                                        onStatus={onStatus}

                                        onInterview={onInterview}

                                        onFeedback={onFeedback}

                                        onOffer={onOffer}

                                        onJoin={onJoin}

                                    />

                                ))

                                :

                                (

                                    <tr>

                                        <td

                                            colSpan={7}

                                            className="px-6 py-16 text-center"

                                        >

                                            <div className="flex flex-col items-center">

                                                <div className="text-lg font-semibold text-slate-700">

                                                    No Applications Found

                                                </div>

                                                <p className="mt-2 text-sm text-slate-500">

                                                    Applications will appear here after candidates apply for jobs.

                                                </p>

                                            </div>

                                        </td>

                                    </tr>

                                )

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}