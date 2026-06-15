"use client";

import {
  FileText,
  CalendarDays,
  Fingerprint,
  Wallet,
} from "lucide-react";

const stats = [
  {
    title: "HR Notices",
    value: "03",
    sub: "Unread",
    icon: FileText,
    bg: "bg-indigo-50",
    color: "text-indigo-600",
  },
  {
    title: "Upcoming Leave",
    value: "02",
    sub: "Days",
    icon: CalendarDays,
    bg: "bg-orange-50",
    color: "text-orange-500",
  },
  {
    title: "Attendance",
    value: "Present",
    sub: "Today",
    icon: Fingerprint,
    bg: "bg-green-50",
    color: "text-green-600",
  },
  {
    title: "Payroll",
    value: "May 2024",
    sub: "Latest",
    icon: Wallet,
    bg: "bg-emerald-50",
    color: "text-emerald-600",
  },
];

export default function WelcomeCard() {
  return (
    <div className="bg-white border border-[#E5EAF3] rounded-2xl p-5">
      <h2 className="text-2xl font-bold text-[#0B2A66]">
        Welcome Back, John! 👋
      </h2>

      <p className="text-gray-500 text-sm mt-1">
        Here's what's happening with your account today.
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="border border-[#E5EAF3] rounded-xl p-4 text-center"
            >
              <div
                className={`h-12 w-12 mx-auto rounded-xl flex items-center justify-center ${item.bg}`}
              >
                <Icon
                  size={24}
                  className={item.color}
                />
              </div>

              <p className="text-xs text-gray-500 mt-3">
                {item.title}
              </p>

              <h3 className="text-2xl font-bold text-[#0B2A66] mt-2">
                {item.value}
              </h3>

              <p className="text-xs text-gray-400 mt-1">
                {item.sub}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}