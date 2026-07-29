"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import PageHeader from "../../../../components/admin/common/PageHeader";
import { getSalaryRevisionHistory } from "../../../../services/employeeSalary.service";

export default function SalaryHistoryPage() {

    const { employeeId } = useParams();

    const [loading, setLoading] = useState(true);

    const [history, setHistory] = useState([]);

    useEffect(() => {

        loadHistory();

    }, []);

    const loadHistory = async () => {

        try {

            const res = await getSalaryRevisionHistory(employeeId);

            setHistory(res.data || []);

        }

        catch (err) {

            console.error(err);

        }

        finally {

            setLoading(false);

        }

    };

    if (loading) {

        return <div className="p-10">Loading...</div>;

    }

    return (

        <div className="space-y-6">

            <PageHeader

                title="Salary Revision History"

                description="Complete salary revision timeline"

            />

            <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">

                <table className="w-full">

                    <thead className="bg-slate-50">

                        <tr>

                            <th className="text-left px-6 py-4">

                                Effective Date

                            </th>

                            <th className="text-right px-6 py-4">

                                Previous Salary

                            </th>

                            <th className="text-right px-6 py-4">

                                Revised Salary

                            </th>

                            <th className="text-center px-6 py-4">

                                Revised By

                            </th>

                            <th className="text-left px-6 py-4">

                                Remarks

                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            history.length === 0 && (

                                <tr>

                                    <td
                                        colSpan={5}
                                        className="text-center py-8"
                                    >

                                        No revision history available.

                                    </td>

                                </tr>

                            )

                        }

                        {

                            history.map((item) => (

                                <tr

                                    key={item._id}

                                    className="border-t"

                                >

                                    <td className="px-6 py-4">

                                        {

                                            new Date(

                                                item.effectiveFrom

                                            ).toLocaleDateString()

                                        }

                                    </td>

                                    <td className="px-6 py-4 text-right">

                                        ₹ {item.previousGrossSalary}

                                    </td>

                                    <td className="px-6 py-4 text-right font-semibold text-green-600">

                                        ₹ {item.revisedGrossSalary}

                                    </td>

                                    <td className="px-6 py-4 text-center">

                                        {item.createdBy?.name}

                                    </td>

                                    <td className="px-6 py-4">

                                        {item.remarks || "-"}

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}