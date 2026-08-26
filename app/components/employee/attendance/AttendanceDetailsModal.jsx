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
        <div className="rounded-xl border border-slate-100/90 bg-slate-50/50 p-3.5 sm:p-4 transition-all hover:bg-[#EEF4FF]/30 hover:border-blue-100">
            <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                <Icon size={14} className="text-[#0D3B8E]" />
                {label}
            </div>

            <div className="mt-1.5 font-bold text-slate-900 text-sm break-words">
                {value || "-"}
            </div>
        </div>
    );

    return (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl sm:rounded-[20px] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200/80">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-slate-100 px-6 sm:px-8 py-5 flex justify-between items-center z-10">
                    <div>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-[#072352] tracking-tight">
                            Attendance Details
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
                            Complete attendance information
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="w-9 h-9 rounded-xl border border-slate-200/90 bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors"
                    >
                        <X size={17} />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-8 space-y-6">
                    <div className="flex flex-wrap justify-between items-center gap-4 bg-slate-50/60 p-4 rounded-xl border border-slate-100">
                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                Attendance Date
                            </p>
                            <h3 className="text-base sm:text-lg font-bold text-[#0B2A66] mt-0.5">
                                {formatDate(attendance.attendanceDate)}
                            </h3>
                        </div>

                        <StatusBadge status={attendance.status} />
                    </div>

                    {/* Information Grid */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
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
                    <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-5">
                        <h3 className="text-sm font-bold text-[#0B2A66] mb-4 uppercase tracking-wider">
                            Attendance Timeline
                        </h3>

                        <div className="space-y-4">
                            <div className="flex gap-3.5 items-start">
                                <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 mt-1 ring-4 ring-emerald-50 shrink-0" />
                                <div>
                                    <h4 className="text-sm font-bold text-slate-800">
                                        Checked In
                                    </h4>
                                    <p className="text-xs text-slate-500 font-medium">
                                        {formatTime(attendance.checkIn)}
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-3.5 items-start">
                                <div className="w-3.5 h-3.5 rounded-full bg-amber-500 mt-1 ring-4 ring-amber-50 shrink-0" />
                                <div>
                                    <h4 className="text-sm font-bold text-slate-800">
                                        Checked Out
                                    </h4>
                                    <p className="text-xs text-slate-500 font-medium">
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