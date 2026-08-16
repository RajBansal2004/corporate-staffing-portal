"use client";

import {
  Users,
  CheckCircle,
  XCircle,
  Clock,
  Calendar,
} from "lucide-react";

const cards = [
  {
    title: "Total",
    key: "total",
    icon: Users,
    color: "text-blue-600",
  },
  {
    title: "Present",
    key: "present",
    icon: CheckCircle,
    color: "text-green-600",
  },
  {
    title: "Absent",
    key: "absent",
    icon: XCircle,
    color: "text-red-600",
  },
  {
    title: "Leave",
    key: "leave",
    icon: Calendar,
    color: "text-yellow-600",
  },
  {
    title: "Half Day",
    key: "halfDay",
    icon: Clock,
    color: "text-orange-600",
  },
];

export default function AttendanceStats({
  dashboard,
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-5 mb-6">

      {cards.map((card) => {

        const Icon = card.icon;

        return (
          <div
            key={card.key}
            className="flex justify-between rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_2px_16px_rgba(15,23,42,0.04)]"
          >

            <div>

              <p className="text-gray-500 text-sm">
                {card.title}
              </p>

              <h3 className="text-3xl font-bold mt-2">
                {dashboard?.[card.key] || 0}
              </h3>

            </div>

            <Icon
              className={card.color}
              size={34}
            />

          </div>
        );
      })}

    </div>
  );
}