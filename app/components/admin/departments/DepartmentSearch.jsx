"use client";

export default function DepartmentSearch({
    value,
    status,
    onChange,
    onStatusChange,
}) {
    return (
        <div className="flex flex-col lg:flex-row gap-4">
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Search Department"
                className="border border-slate-300 rounded-lg px-4 py-2 w-80 text-sm outline-none focus:ring-2 focus:ring-[#0D3B8E]/20 focus:border-[#0D3B8E] transition"
            />

            <select
                value={status}
                onChange={(e) => onStatusChange(e.target.value)}
                className="border border-slate-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0D3B8E]/20 focus:border-[#0D3B8E] transition"
            >
                <option value="">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
            </select>
        </div>
    );
}
