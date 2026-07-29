"use client";

import Link from "next/link";
import {
    Eye,
    Download,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import PayrollStatusBadge from "./PayrollStatusBadge";
import EmptyPayroll from "./EmptyPayroll";

export default function PayrollTable({

    payrolls = [],

    loading,

    page,

    totalPages,

    onPageChange,

}) {

    if (loading) {

        return (

            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">

                {[1,2,3,4,5].map((item)=>(

                    <div
                        key={item}
                        className="animate-pulse border-b last:border-none p-5"
                    >

                        <div className="h-5 bg-gray-200 rounded w-full"/>

                    </div>

                ))}

            </div>

        );

    }

    if (!payrolls.length) {

        return <EmptyPayroll />;

    }

    return (

        <div className="space-y-5">

            {/* Desktop */}

            <div className="hidden lg:block bg-white rounded-2xl border border-gray-200 overflow-hidden">

                <table className="w-full">

                    <thead className="bg-gray-50">

                        <tr>

                            <TableHead>
                                Month
                            </TableHead>

                            <TableHead>
                                Gross
                            </TableHead>

                            <TableHead>
                                Deduction
                            </TableHead>

                            <TableHead>
                                Net Salary
                            </TableHead>

                            <TableHead>
                                Status
                            </TableHead>

                            <TableHead>
                                Action
                            </TableHead>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            payrolls.map((item)=>(

                                <tr
                                    key={item._id}
                                    className="border-t hover:bg-gray-50 transition"
                                >

                                    <TableCell>

                                        {item.month}/{item.year}

                                    </TableCell>

                                    <TableCell>

                                        ₹ {Number(item.grossSalary || 0).toLocaleString()}

                                    </TableCell>

                                    <TableCell>

                                        ₹ {Number(item.totalDeduction || 0).toLocaleString()}

                                    </TableCell>

                                    <TableCell>

                                        <span className="font-semibold text-blue-600">

                                            ₹ {Number(item.netSalary || 0).toLocaleString()}

                                        </span>

                                    </TableCell>

                                    <TableCell>

                                        <PayrollStatusBadge
                                            status={item.status}
                                        />

                                    </TableCell>

                                    <TableCell>

                                        <div className="flex gap-3">

                                            <Link

                                                href={`/employee/payroll/${item._id}/salary-slip`}

                                                className="text-blue-600 hover:text-blue-700"

                                            >

                                                <Eye size={18}/>

                                            </Link>

                                            <Link

                                                href={`/employee/payroll/${item._id}/salary-slip`}

                                                className="text-green-600 hover:text-green-700"

                                            >

                                                <Download size={18}/>

                                            </Link>

                                        </div>

                                    </TableCell>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

            {/* Mobile */}

            <div className="grid gap-4 lg:hidden">

                {

                    payrolls.map((item)=>(

                        <div

                            key={item._id}

                            className="bg-white rounded-2xl border border-gray-200 p-5"

                        >

                            <div className="flex justify-between items-center">

                                <div>

                                    <h3 className="font-semibold">

                                        {item.month}/{item.year}

                                    </h3>

                                    <p className="text-sm text-gray-500">

                                        Net Salary

                                    </p>

                                    <p className="text-xl font-bold text-blue-600 mt-1">

                                        ₹ {Number(item.netSalary || 0).toLocaleString()}

                                    </p>

                                </div>

                                <PayrollStatusBadge
                                    status={item.status}
                                />
                            </div>

                            <div className="mt-5 flex gap-3">

                                <Link

                                    href={`/employee/payroll/${item._id}/salary-slip`}

                                    className="flex-1 rounded-xl bg-blue-600 text-white py-2 text-center"

                                >

                                    View Slip

                                </Link>

                                <Link

                                    href={`/employee/payroll/${item._id}/salary-slip`}

                                    className="flex items-center justify-center rounded-xl border px-4"

                                >

                                    <Download size={18}/>

                                </Link>

                            </div>

                        </div>

                    ))

                }

            </div>

            {/* Pagination */}

            {

                totalPages > 1 && (

                    <div className="flex justify-end gap-2">

                        <button

                            disabled={page===1}

                            onClick={()=>onPageChange(page-1)}

                            className="h-10 w-10 rounded-lg border disabled:opacity-50"

                        >

                            <ChevronLeft size={18}/>

                        </button>

                        <button

                            disabled={page===totalPages}

                            onClick={()=>onPageChange(page+1)}

                            className="h-10 w-10 rounded-lg border disabled:opacity-50"

                        >

                            <ChevronRight size={18}/>

                        </button>

                    </div>

                )

            }

        </div>

    );

}

function TableHead({children}){

    return(

        <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">

            {children}

        </th>

    );

}

function TableCell({children}){

    return(

        <td className="px-6 py-4 text-sm text-gray-700">

            {children}

        </td>

    );

}