"use client";

import {
    X,
    CalendarDays,
    Clock3,
    Timer,
    Building2,
    MapPin,
    User,
    ClipboardList,
} from "lucide-react";

import StatusBadge from "./StatusBadge";

export default function AttendanceDetailsModal({

    open,
    attendance,
    onClose,

}) {

    if (!open || !attendance) return null;

    const formatDate = (date) => {

        if (!date) return "-";

        return new Date(date).toLocaleDateString("en-IN", {
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric",
        });

    };

    const formatTime = (time) => {

        if (!time) return "--";

        return new Date(time).toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
        });

    };

    const Item = ({ icon: Icon, label, value }) => (

        <div className="rounded-2xl border border-slate-200 p-5">

            <div className="flex items-center gap-2 text-slate-500 text-sm">

                <Icon size={16} />

                {label}

            </div>

            <div className="mt-2 font-semibold text-slate-800">

                {value || "-"}

            </div>

        </div>

    );

    return (

        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

            <div className="bg-white rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl">

                {/* Header */}

                <div className="sticky top-0 bg-white border-b px-8 py-6 flex justify-between items-center">

                    <div>

                        <h2 className="text-2xl font-bold">

                            Attendance Details

                        </h2>

                        <p className="text-slate-500 mt-1">

                            Complete attendance information

                        </p>

                    </div>

                    <button

                        onClick={onClose}

                        className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center"

                    >

                        <X size={18} />

                    </button>

                </div>

                {/* Body */}

                <div className="p-8 space-y-8">

                    <div className="flex justify-between items-center">

                        <div>

                            <h3 className="text-xl font-bold">

                                {formatDate(attendance.attendanceDate)}

                            </h3>

                        </div>

                        <StatusBadge status={attendance.status} />
                    </div>

                    {/* Information Grid */}

                    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">

                        <Item

                            icon={User}

                            label="Employee"

                            value={attendance.employee?.fullName}

                        />

                        <Item

                            icon={Building2}

                            label="Client"

                            value={attendance.client?.companyName}

                        />

                        <Item

                            icon={MapPin}

                            label="Site"

                            value={attendance.site?.siteName}

                        />

                        <Item

                            icon={Clock3}

                            label="Check In"

                            value={formatTime(attendance.checkIn)}

                        />

                        <Item

                            icon={Clock3}

                            label="Check Out"

                            value={formatTime(attendance.checkOut)}

                        />

                        <Item

                            icon={Timer}

                            label="Working Hours"

                            value={`${attendance.totalHours || 0} Hours`}

                        />

                        <Item

                            icon={Timer}

                            label="Overtime"

                            value={`${attendance.overtimeHours || 0} Hours`}

                        />

                        <Item

                            icon={CalendarDays}

                            label="Shift"

                            value={attendance.shift}

                        />

                        <Item

                            icon={ClipboardList}

                            label="Remarks"

                            value={attendance.remarks || "No remarks"}

                        />

                    </div>

                    {/* Timeline */}

                    <div className="rounded-2xl border border-slate-200 p-6">

                        <h3 className="text-lg font-bold mb-5">

                            Attendance Timeline

                        </h3>

                        <div className="space-y-6">

                            <div className="flex gap-4">

                                <div className="w-4 h-4 rounded-full bg-green-500 mt-1"></div>

                                <div>

                                    <h4 className="font-semibold">

                                        Checked In

                                    </h4>

                                    <p className="text-slate-500">

                                        {formatTime(attendance.checkIn)}

                                    </p>

                                </div>

                            </div>

                            <div className="flex gap-4">

                                <div className="w-4 h-4 rounded-full bg-red-500 mt-1"></div>

                                <div>

                                    <h4 className="font-semibold">

                                        Checked Out

                                    </h4>

                                    <p className="text-slate-500">

                                        {formatTime(attendance.checkOut)}

                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}