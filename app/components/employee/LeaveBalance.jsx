"use client";

const leaves = [
  {
    title: "Casual Leave",
    value: "08",
  },
  {
    title: "Medical Leave",
    value: "05",
  },
  {
    title: "Privilege Leave",
    value: "12",
  },
  {
    title: "Earned Leave",
    value: "06",
  },
];

export default function LeaveBalance() {
  return (
    <div className="bg-white border border-[#E5EAF3] rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-bold text-[#0B2A66]">
          Leave Balance
        </h3>

        <button className="text-sm text-[#0A4BAF] font-medium">
          View Details
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {leaves.map((item, index) => (
          <div
            key={index}
            className="border border-[#E5EAF3] rounded-xl p-4 text-center"
          >
            <p className="text-xs text-gray-500">
              {item.title}
            </p>

            <h3 className="text-3xl font-bold text-[#0B2A66] mt-2">
              {item.value}
            </h3>

            <p className="text-xs text-gray-400">
              Days
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}