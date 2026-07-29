"use client";

import LoaderTable from "../common/LoaderTable";
import EmptyState from "../common/EmptyState";
import Pagination from "../common/Pagination";

import ClientRow from "./ClientRow";

export default function ClientTable({
    clients = [],
    loading,
    page,
    limit,
    total,
    totalPages,
    onPageChange,
    onDelete,
}) {
    if (loading) {
        return <LoaderTable rows={8} cols={7} />;
    }

    if (!clients.length) {
        return (
            <EmptyState
                title="No Clients Found"
                description="Create your first client to start managing deployments."
            />
        );
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="overflow-x-auto">

                <table className="w-full min-w-[1350px] border-collapse">

                    <thead className="bg-slate-50">

                        <tr className="border-b border-slate-200">

                            <th className="w-[280px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Client
                            </th>

                            <th className="w-[140px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Code
                            </th>

                            <th className="w-[240px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Contact
                            </th>

                            <th className="w-[180px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                City
                            </th>

                            <th className="w-[220px] px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">
                                Industry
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

                        {clients.map((client) => (
                            <ClientRow
                                key={client._id}
                                client={client}
                                onDelete={onDelete}
                            />
                        ))}

                    </tbody>

                </table>

            </div>

            <Pagination
                currentPage={page}
                totalPages={totalPages}
                totalRecords={total}
                perPage={limit}
                label="Clients"
                onPageChange={onPageChange}
            />

        </div>
    );
}