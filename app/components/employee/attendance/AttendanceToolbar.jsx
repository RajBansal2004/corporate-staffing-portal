"use client";

import {
    Search,
    RotateCcw,
    Download,
    Calendar,
} from "lucide-react";

export default function AttendanceToolbar({
    search,
    setSearch,
    month,
    setMonth,
    status,
    setStatus,
    onReset,
    onExport,
}) {
    return (
        <div className="rounded-2xl sm:rounded-[20px] border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs">
            <div className="flex flex-col xl:flex-row gap-3.5 xl:items-center xl:justify-between">
                {/* Left Controls */}
                <div className="flex flex-1 flex-col md:flex-row gap-3">
                    {/* Search */}
                    <div className="relative flex-1">
                        <Search
                            size={17}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                        />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search attendance by client, site..."
                            className="w-full h-11 rounded-xl border border-slate-200/90 bg-slate-50/50 hover:bg-white focus:bg-white text-xs sm:text-sm font-medium text-slate-800 transition-all pl-10 pr-4 outline-none focus:border-[#0D3B8E] focus:ring-2 focus:ring-[#0D3B8E]/10 placeholder:text-slate-400"
                        />
                    </div>

                    {/* Month */}
                    <div className="relative">
                        <Calendar
                            size={17}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                        />
                        <input
                            type="month"
                            value={month}
                            onChange={(e) => setMonth(e.target.value)}
                            className="w-full md:w-auto h-11 rounded-xl border border-slate-200/90 bg-slate-50/50 hover:bg-white focus:bg-white text-xs sm:text-sm font-medium text-slate-800 transition-all pl-10 pr-4 outline-none focus:border-[#0D3B8E] focus:ring-2 focus:ring-[#0D3B8E]/10"
                        />
                    </div>

                    {/* Status */}
                    <div>
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="w-full md:w-auto h-11 rounded-xl border border-slate-200/90 bg-slate-50/50 hover:bg-white focus:bg-white text-xs sm:text-sm font-medium text-slate-800 transition-all px-3.5 outline-none focus:border-[#0D3B8E] focus:ring-2 focus:ring-[#0D3B8E]/10"
                        >
                            <option value="">All Status</option>
                            <option value="Present">Present</option>
                            <option value="Absent">Absent</option>
                            <option value="Half Day">Half Day</option>
                            <option value="Leave">Leave</option>
                            <option value="Holiday">Holiday</option>
                            <option value="Week Off">Week Off</option>
                        </select>
                    </div>
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-2.5 shrink-0">
                    <button
                        onClick={onReset}
                        className="flex-1 sm:flex-none h-11 px-4 sm:px-5 rounded-xl border border-slate-200/90 bg-white text-slate-700 font-semibold hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center gap-2 text-xs sm:text-sm shadow-2xs"
                    >
                        <RotateCcw size={15} />
                        Reset
                    </button>

                    <button
                        onClick={onExport}
                        className="flex-1 sm:flex-none h-11 px-4 sm:px-5 rounded-xl bg-[#0D3B8E] hover:bg-[#092B6B] active:scale-[0.98] text-white font-semibold transition-all flex items-center justify-center gap-2 text-xs sm:text-sm shadow-2xs hover:shadow-sm"
                    >
                        <Download size={15} />
                        Export
                    </button>
                </div>
            </div>
        </div>
    );
}