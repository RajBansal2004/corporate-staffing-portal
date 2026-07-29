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

        <div
            className="
            bg-white
            rounded-3xl
            border
            border-slate-200
            shadow-sm
            p-5
            "
        >

            <div className="flex flex-col xl:flex-row gap-4 xl:items-center xl:justify-between">

                {/* Left */}

                <div className="flex flex-1 flex-col md:flex-row gap-4">

                    {/* Search */}

                    <div className="relative flex-1">

                        <Search
                            size={18}
                            className="
                            absolute
                            left-4
                            top-1/2
                            -translate-y-1/2
                            text-slate-400
                            "
                        />

                        <input

                            value={search}

                            onChange={(e)=>setSearch(e.target.value)}

                            placeholder="Search attendance..."

                            className="
                            w-full
                            h-12
                            rounded-xl
                            border
                            border-slate-200
                            pl-11
                            pr-4
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                            transition
                            "

                        />

                    </div>

                    {/* Month */}

                    <div className="relative">

                        <Calendar
                            size={18}
                            className="
                            absolute
                            left-4
                            top-1/2
                            -translate-y-1/2
                            text-slate-400
                            "
                        />

                        <input

                            type="month"

                            value={month}

                            onChange={(e)=>setMonth(e.target.value)}

                            className="
                            h-12
                            rounded-xl
                            border
                            border-slate-200
                            pl-11
                            pr-4
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                            "

                        />

                    </div>

                    {/* Status */}

                    <select

                        value={status}

                        onChange={(e)=>setStatus(e.target.value)}

                        className="
                        h-12
                        rounded-xl
                        border
                        border-slate-200
                        px-4
                        outline-none
                        focus:ring-2
                        focus:ring-blue-500
                        "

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

                {/* Right */}

                <div className="flex gap-3">

                    <button

                        onClick={onReset}

                        className="
                        h-12
                        px-5
                        rounded-xl
                        border
                        border-slate-200
                        hover:bg-slate-100
                        flex
                        items-center
                        gap-2
                        transition
                        "

                    >

                        <RotateCcw size={17}/>

                        Reset

                    </button>

                    <button

                        onClick={onExport}

                        className="
                        h-12
                        px-5
                        rounded-xl
                        bg-blue-600
                        hover:bg-blue-700
                        text-white
                        flex
                        items-center
                        gap-2
                        transition
                        "

                    >

                        <Download size={17}/>

                        Export

                    </button>

                </div>

            </div>

        </div>

    );

}