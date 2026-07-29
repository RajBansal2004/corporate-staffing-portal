"use client";

import {
    X,
    CalendarDays,
    Clock3,
    FileText,
    Download,
    CheckCircle2,
    XCircle,
    User,
    BriefcaseBusiness,
    Building2,
    Printer,
} from "lucide-react";

const statusStyle = {
    Pending: "bg-amber-100 text-amber-700 border border-amber-200",
    Approved: "bg-green-100 text-green-700 border border-green-200",
    Rejected: "bg-red-100 text-red-700 border border-red-200",
    Cancelled: "bg-slate-100 text-slate-700 border border-slate-200",
};

export default function LeaveDetailsDrawer({

    open,

    leave,

    onClose,

}) {

    if (!open || !leave) return null;

    return (

        <>

            {/* Overlay */}

            <div

                onClick={onClose}

                className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"

            />

            {/* Drawer */}

            <div className="fixed right-0 top-0 z-50 h-screen w-full overflow-y-auto bg-white shadow-2xl md:w-[560px]">

                {/* Header */}

                <div className="sticky top-0 border-b bg-white p-6">

                    <div className="flex items-center justify-between">

                        <div>

                            <h2 className="text-2xl font-bold">

                                Leave Details

                            </h2>

                            <p className="mt-1 text-slate-500">

                                {leave.leaveNo}

                            </p>

                        </div>

                        <button

                            onClick={onClose}

                            className="rounded-xl p-2 hover:bg-slate-100"

                        >

                            <X />

                        </button>

                    </div>

                </div>

                {/* Body */}

                <div className="space-y-6 p-6">

                    {/* Status */}

                    <div className="rounded-2xl border border-slate-200 p-5">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-sm text-slate-500">

                                    Current Status

                                </p>

                                <span

                                    className={`mt-2 inline-flex rounded-full px-4 py-2 text-sm font-semibold ${statusStyle[leave.status]}`}

                                >

                                    {leave.status}

                                </span>

                            </div>

                            <CalendarDays

                                size={38}

                                className="text-blue-600"

                            />

                        </div>

                    </div>

                    {/* Employee */}

                    <div className="rounded-2xl border border-slate-200">

                        <div className="border-b p-4 font-semibold">

                            Employee Information

                        </div>

                        <div className="space-y-4 p-5">

                            <div className="flex items-center gap-3">

                                <User className="text-blue-600" />

                                <div>

                                    <p className="text-xs text-slate-500">

                                        Employee

                                    </p>

                                    <h4 className="font-semibold">

                                        {leave.employee?.user?.name || "-"}

                                    </h4>

                                </div>

                            </div>

                            <div className="flex items-center gap-3">

                                <Building2 className="text-blue-600" />

                                <div>

                                    <p className="text-xs text-slate-500">

                                        Department

                                    </p>

                                    <h4>

                                        {leave.employee?.department || "-"}

                                    </h4>

                                </div>

                            </div>

                            <div className="flex items-center gap-3">

                                <BriefcaseBusiness className="text-blue-600" />

                                <div>

                                    <p className="text-xs text-slate-500">

                                        Designation

                                    </p>

                                    <h4>

                                        {leave.employee?.designation || "-"}

                                    </h4>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Leave */}

                    <div className="rounded-2xl border border-slate-200">

                        <div className="border-b p-4 font-semibold">

                            Leave Information

                        </div>

                        <div className="grid gap-5 p-5 md:grid-cols-2">

                            <Info

                                label="Leave Type"

                                value={leave.leaveType}

                            />

                            <Info

                                label="Total Days"

                                value={leave.totalDays}

                            />

                            <Info

                                label="From Date"

                                value={new Date(

                                    leave.fromDate

                                ).toLocaleDateString()}

                            />

                            <Info

                                label="To Date"

                                value={new Date(

                                    leave.toDate

                                ).toLocaleDateString()}

                            />

                        </div>

                    </div>

                    {/* Reason */}

                    <div className="rounded-2xl border border-slate-200">

                        <div className="border-b p-4 font-semibold">

                            Reason

                        </div>

                        <div className="p-5 text-slate-600">

                            {leave.reason}

                        </div>

                    </div>

                    {/* Attachment */}

                    {leave.attachment?.url && (

                        <div className="rounded-2xl border border-slate-200">

                            <div className="border-b p-4 font-semibold">

                                Attachment

                            </div>

                            <div className="p-5">

                                <a

                                    href={leave.attachment.url}

                                    target="_blank"

                                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-white"

                                >

                                    <Download size={18} />

                                    Download File

                                </a>

                            </div>

                        </div>

                    )}

                    {/* Approval */}

                    {leave.status === "Approved" && (

                        <div className="rounded-2xl border border-green-200 bg-green-50 p-5">

                            <div className="flex items-center gap-3">

                                <CheckCircle2 className="text-green-600" />

                                <div>

                                    <h4 className="font-semibold">

                                        Approved

                                    </h4>

                                    <p className="text-sm text-slate-600">

                                        {new Date(

                                            leave.approvedAt

                                        ).toLocaleString()}

                                    </p>

                                </div>

                            </div>

                        </div>

                    )}

                    {/* Rejection */}

                    {leave.status === "Rejected" && (

                        <div className="rounded-2xl border border-red-200 bg-red-50 p-5">

                            <div className="flex items-center gap-3">

                                <XCircle className="text-red-600" />

                                <div>

                                    <h4 className="font-semibold">

                                        Rejected

                                    </h4>

                                    <p className="mt-2 text-sm">

                                        {leave.rejectionReason}

                                    </p>

                                </div>

                            </div>

                        </div>

                    )}

                </div>

                {/* Footer */}

                <div className="sticky bottom-0 flex gap-3 border-t bg-white p-5">

                    <button

                        onClick={() => window.print()}

                        className="flex-1 rounded-xl border py-3 font-semibold hover:bg-slate-100"

                    >

                        <span className="flex items-center justify-center gap-2">

                            <Printer size={18} />

                            Print

                        </span>

                    </button>

                    <button

                        onClick={onClose}

                        className="flex-1 rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"

                    >

                        Close

                    </button>

                </div>

            </div>

        </>

    );

}

function Info({

    label,

    value,

}) {

    return (

        <div>

            <p className="text-xs uppercase tracking-wide text-slate-500">

                {label}

            </p>

            <h4 className="mt-1 font-semibold text-slate-800">

                {value || "-"}

            </h4>

        </div>

    );

}