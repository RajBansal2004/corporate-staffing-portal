"use client";

import Pagination from "../common/Pagination";
import TestimonialRow from "./TestimonialRow";

export default function TestimonialTable({
    testimonials = [],
    pagination,
    loading,
    onPageChange,
    onView,
     onDelete,
}) {
    return (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

            <div className="overflow-x-auto">

                <table className="min-w-full border-collapse">

                    <thead className="sticky top-0 z-10 bg-slate-100">

                        <tr className="text-left text-sm font-semibold text-slate-700">

                            <th className="sticky left-0 z-20 bg-slate-100 px-5 py-4">
                                Client
                            </th>

                            <th className="px-5 py-4">
                                Company
                            </th>

                            <th className="px-5 py-4">
                                Designation
                            </th>

                            <th className="px-5 py-4 text-center">
                                Rating
                            </th>

                            <th className="min-w-[320px] px-5 py-4">
                                Testimonial
                            </th>

                            <th className="px-5 py-4 text-center">
                                Status
                            </th>

                            <th className="px-5 py-4 text-center">
                                Featured
                            </th>

                            <th className="px-5 py-4">
                                Created
                            </th>

                            <th className="px-5 py-4 text-center">
                                Action
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {loading ? (

                            <tr>

                                <td
                                    colSpan={9}
                                    className="py-20 text-center text-slate-500"
                                >
                                    Loading testimonials...
                                </td>

                            </tr>

                        ) : testimonials.length === 0 ? (

                            <tr>

                                <td
                                    colSpan={9}
                                    className="py-20 text-center text-slate-500"
                                >
                                    No testimonials found.
                                </td>

                            </tr>

                        ) : (

                            testimonials.map((testimonial) => (

                                <TestimonialRow
                                    key={testimonial._id}
                                    testimonial={testimonial}
                                    onView={onView}
                                    onDelete={onDelete}
                                />

                            ))

                        )}

                    </tbody>

                </table>

            </div>

            <Pagination
                currentPage={pagination?.page || 1}
                totalPages={pagination?.totalPages || 1}
                totalRecords={pagination?.total || 0}
                perPage={pagination?.limit || 10}
                onPageChange={onPageChange}
                label="Testimonials"
            />

        </div>
    );
}