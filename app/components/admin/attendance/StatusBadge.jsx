"use client";

const COLORS = {
  Present: "bg-green-100 text-green-700",
  Absent: "bg-red-100 text-red-700",
  Leave: "bg-yellow-100 text-yellow-700",
  "Half Day": "bg-orange-100 text-orange-700",
  Holiday: "bg-blue-100 text-blue-700",
  "Week Off": "bg-purple-100 text-purple-700",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-semibold ${
        COLORS[status] || "bg-gray-100 text-gray-700"
      }`}
    >
      {status}
    </span>
  );
}