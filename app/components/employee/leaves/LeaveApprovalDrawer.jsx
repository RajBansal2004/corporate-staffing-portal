"use client";

import { useEffect, useState } from "react";

import {
    X,
    CheckCircle2,
    XCircle,
    CalendarDays,
    User,
    Building2,
    FileText,
    Download,
    MessageSquare,
} from "lucide-react";

const STATUS = {
    Pending: "bg-amber-100 text-amber-700",
    Approved: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
    Cancelled: "bg-slate-100 text-slate-700",
};

export default function LeaveApprovalDrawer({

    open,
    leave,
    processing = false,
    onClose,
    onApprove,
    onReject,

}) {

    const [remarks, setRemarks] = useState("");

    const [rejectReason, setRejectReason] = useState("");

    useEffect(() => {

        if (open) {

            setRemarks("");

            setRejectReason("");

        }

    }, [open]);

    if (!open || !leave) return null;

    return (

        <>

            <div

                onClick={onClose}

                className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"

            />

            <aside className="fixed right-0 top-0 z-50 h-screen w-full overflow-y-auto bg-white shadow-2xl md:w-[620px]">

                {/* Header */}

                <div className="sticky top-0 border-b bg-white p-6">

                    <div className="flex items-start justify-between">

                        <div>

                            <h2 className="text-2xl font-bold">

                                Leave Approval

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

                    <div className="rounded-2xl border p-5">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-sm text-slate-500">

                                    Current Status

                                </p>

                                <span className={`mt-2 inline-flex rounded-full px-4 py-2 text-sm font-semibold ${STATUS[leave.status]}`}>

                                    {leave.status}

                                </span>

                            </div>

                            <CalendarDays

                                className="text-blue-600"

                                size={36}

                            />

                        </div>

                    </div>

                    {/* Employee */}

                    <div className="rounded-2xl border">

                        <div className="border-b p-4 font-semibold">

                            Employee Information

                        </div>

                        <div className="space-y-5 p-5">

                            <Info

                                icon={<User size={18}/>}

                                label="Employee"

                                value={leave.employee?.user?.name}

                            />

                            <Info

                                icon={<Building2 size={18}/>}

                                label="Department"

                                value={leave.employee?.department}

                            />

                            <Info

                                icon={<CalendarDays size={18}/>}

                                label="Leave Type"

                                value={leave.leaveType}

                            />

                            <Info

                                icon={<CalendarDays size={18}/>}

                                label="Duration"

                                value={`${new Date(leave.fromDate).toLocaleDateString()} - ${new Date(leave.toDate).toLocaleDateString()}`}

                            />

                            <Info

                                icon={<CalendarDays size={18}/>}

                                label="Total Days"

                                value={leave.totalDays}

                            />

                        </div>

                    </div>

                    {/* Reason */}

                    <div className="rounded-2xl border">

                        <div className="border-b p-4 font-semibold">

                            Leave Reason

                        </div>

                        <div className="p-5 text-slate-600">

                            {leave.reason}

                        </div>

                    </div>

                    {/* Attachment */}

                    {leave.attachment?.url && (

                        <div className="rounded-2xl border">

                            <div className="border-b p-4 font-semibold">

                                Attachment

                            </div>

                            <div className="p-5">

                                <a

                                    href={leave.attachment.url}

                                    target="_blank"

                                    rel="noreferrer"

                                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-white"

                                >

                                    <Download size={18}/>

                                    Download Attachment

                                </a>

                            </div>

                        </div>

                    )}

                    {/* Approval Remarks */}

                    <div className="rounded-2xl border">

                        <div className="border-b p-4 font-semibold">

                            Approval Remarks

                        </div>

                        <div className="p-5">

                            <textarea

                                rows={4}

                                value={remarks}

                                onChange={(e)=>setRemarks(e.target.value)}

                                placeholder="Optional remarks..."

                                className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"

                            />

                        </div>

                    </div>

                    {/* Reject Reason */}

                    <div className="rounded-2xl border">

                        <div className="border-b p-4 font-semibold text-red-600">

                            Reject Reason

                        </div>

                        <div className="p-5">

                            <textarea

                                rows={4}

                                value={rejectReason}

                                onChange={(e)=>setRejectReason(e.target.value)}

                                placeholder="Required if rejecting..."

                                className="w-full rounded-xl border p-4 outline-none focus:border-red-500"

                            />

                        </div>

                    </div>

                </div>

                {/* Footer */}

                <div className="sticky bottom-0 border-t bg-white p-5">

                    <div className="flex flex-col gap-3 sm:flex-row">

                        <button

                            disabled={processing}

                            onClick={()=>onApprove?.({

                                leave,

                                remarks,

                            })}

                            className="flex-1 rounded-xl bg-green-600 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50"

                        >

                            <span className="flex items-center justify-center gap-2">

                                <CheckCircle2 size={18}/>

                                Approve Leave

                            </span>

                        </button>

                        <button

                            disabled={processing}

                            onClick={()=>{

                                if(!rejectReason.trim()){

                                    alert("Reject reason is required.");

                                    return;

                                }

                                onReject?.({

                                    leave,

                                    rejectionReason: rejectReason,

                                });

                            }}

                            className="flex-1 rounded-xl bg-red-600 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50"

                        >

                            <span className="flex items-center justify-center gap-2">

                                <XCircle size={18}/>

                                Reject Leave

                            </span>

                        </button>

                    </div>

                </div>

            </aside>

        </>

    );

}

function Info({

    icon,
    label,
    value,

}) {

    return (

        <div className="flex items-start gap-3">

            <div className="mt-1 text-blue-600">

                {icon}

            </div>

            <div>

                <p className="text-xs uppercase tracking-wide text-slate-500">

                    {label}

                </p>

                <h4 className="font-semibold text-slate-800">

                    {value || "-"}

                </h4>

            </div>

        </div>

    );

}