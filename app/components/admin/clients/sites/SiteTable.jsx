"use client";

import SiteRow from "./SiteRow";
import LoaderTable from "../../common/LoaderTable";
import EmptyState from "../../common/EmptyState";
import Pagination from "../../common/Pagination";

export default function SiteTable({

    sites,

    onEdit,

    onDelete,

    loading,

    page,

    limit,

    total,

    totalPages,

    onPageChange,

}) {

    if (loading) {

        return <LoaderTable rows={8} cols={8} />;

    }

    if (!sites.length) {

        return (

            <EmptyState

                title="No Sites Found"

                description="Create your first client site."

            />

        );

    }

    return (

        <div
            className="
            bg-white
            rounded-2xl
            border
            border-slate-200
            shadow-sm
            overflow-hidden
            "
        >

            {/* Table */}

            <div className="overflow-x-auto">

                <table className="min-w-[1200px] w-full table-fixed">

                    <thead className="bg-slate-50">

                        <tr className="text-sm font-semibold text-slate-700">

                            <th className="w-[22%] px-4 py-4 text-left">

                                Site

                            </th>

                            <th className="w-[18%] px-4 py-4 text-left">

                                Contact

                            </th>

                            <th className="w-[18%] px-4 py-4 text-left">

                                Location

                            </th>

                            <th className="w-[10%] px-4 py-4 text-center">

                                Shift

                            </th>

                            <th className="w-[10%] px-4 py-4 text-center">

                                Manpower

                            </th>

                            <th className="w-[10%] px-4 py-4 text-center">

                                Active

                            </th>

                            <th className="w-[7%] px-4 py-4 text-center">

                                Status

                            </th>

                            <th className="w-[5%] px-4 py-4 text-center">

                                Action

                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            sites.map((site) => (

                                <SiteRow

                                    key={site._id}

                                    site={site}

                                    onEdit={onEdit}

                                    onDelete={onDelete}

                                />

                            ))

                        }

                    </tbody>

                </table>

            </div>

            {/* Pagination */}

            <Pagination

                currentPage={page}

                totalPages={totalPages}

                totalRecords={total}

                perPage={limit}

                label="Sites"

                onPageChange={onPageChange}

            />

        </div>

    );

}