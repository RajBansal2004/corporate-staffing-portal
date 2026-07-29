"use client";

import { useState } from "react";
import {
    Search,
    Filter,
    CalendarDays,
    RotateCcw,
    Download,
    Building2,
    User,
    BriefcaseBusiness,
} from "lucide-react";

export default function AdvancedFilterBar({

    filters = {},

    departments = [],

    employees = [],

    leaveTypes = [],

    branches = [],

    onChange,

    onReset,

    onExport,

}) {

    const [localFilters, setLocalFilters] = useState(filters);

    const update = (key, value) => {

        const data = {

            ...localFilters,

            [key]: value,

        };

        setLocalFilters(data);

        onChange?.(data);

    };

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="flex items-center justify-between border-b p-6">

                <div>

                    <h2 className="text-xl font-bold">

                        Advanced Filters

                    </h2>

                    <p className="mt-1 text-slate-500">

                        Quickly filter leave requests.

                    </p>

                </div>

                <div className="rounded-xl bg-blue-50 p-3">

                    <Filter className="text-blue-600"/>

                </div>

            </div>

            {/* Filters */}

            <div className="grid gap-5 p-6 md:grid-cols-2 xl:grid-cols-4">

                {/* Search */}

                <div className="relative">

                    <Search
                        className="absolute left-3 top-3.5 text-slate-400"
                        size={18}
                    />

                    <input

                        value={localFilters.search || ""}

                        onChange={(e)=>update("search",e.target.value)}

                        placeholder="Search..."

                        className="w-full rounded-xl border py-3 pl-10 pr-4"

                    />

                </div>

                {/* Employee */}

                <Select

                    icon={<User size={16}/>}

                    value={localFilters.employee}

                    onChange={(v)=>update("employee",v)}

                    placeholder="Employee"

                    options={employees}

                />

                {/* Department */}

                <Select

                    icon={<Building2 size={16}/>}

                    value={localFilters.department}

                    onChange={(v)=>update("department",v)}

                    placeholder="Department"

                    options={departments}

                />

                {/* Leave Type */}

                <Select

                    icon={<BriefcaseBusiness size={16}/>}

                    value={localFilters.leaveType}

                    onChange={(v)=>update("leaveType",v)}

                    placeholder="Leave Type"

                    options={leaveTypes}

                />

                {/* Status */}

                <select

                    value={localFilters.status || ""}

                    onChange={(e)=>update("status",e.target.value)}

                    className="rounded-xl border p-3"

                >

                    <option value="">

                        All Status

                    </option>

                    <option>

                        Pending

                    </option>

                    <option>

                        Approved

                    </option>

                    <option>

                        Rejected

                    </option>

                    <option>

                        Cancelled

                    </option>

                </select>

                {/* Branch */}

                <Select

                    value={localFilters.branch}

                    onChange={(v)=>update("branch",v)}

                    placeholder="Branch"

                    options={branches}

                />

                {/* Paid */}

                <select

                    value={localFilters.isPaid || ""}

                    onChange={(e)=>update("isPaid",e.target.value)}

                    className="rounded-xl border p-3"

                >

                    <option value="">

                        Paid / Unpaid

                    </option>

                    <option value="true">

                        Paid Leave

                    </option>

                    <option value="false">

                        Unpaid Leave

                    </option>

                </select>

                {/* Date */}

                <div className="grid grid-cols-2 gap-3">

                    <input

                        type="date"

                        value={localFilters.fromDate || ""}

                        onChange={(e)=>update("fromDate",e.target.value)}

                        className="rounded-xl border p-3"

                    />

                    <input

                        type="date"

                        value={localFilters.toDate || ""}

                        onChange={(e)=>update("toDate",e.target.value)}

                        className="rounded-xl border p-3"

                    />

                </div>

            </div>

            {/* Footer */}

            <div className="flex flex-col gap-3 border-t bg-slate-50 p-6 sm:flex-row sm:justify-end">

                <button

                    onClick={onReset}

                    className="inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 hover:bg-white"

                >

                    <RotateCcw size={18}/>

                    Reset

                </button>

                <button

                    onClick={()=>onExport?.(localFilters)}

                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-800"

                >

                    <Download size={18}/>

                    Export

                </button>

            </div>

        </div>

    );

}

function Select({

    value,

    options,

    onChange,

    placeholder,

    icon,

}) {

    return (

        <div className="relative">

            {icon && (

                <div className="absolute left-3 top-3.5 text-slate-400">

                    {icon}

                </div>

            )}

            <select

                value={value || ""}

                onChange={(e)=>onChange(e.target.value)}

                className={`w-full rounded-xl border p-3 ${icon ? "pl-10" : ""}`}

            >

                <option value="">

                    {placeholder}

                </option>

                {options.map((item)=>(

                    <option

                        key={item.value}

                        value={item.value}

                    >

                        {item.label}

                    </option>

                ))}

            </select>

        </div>

    );

}