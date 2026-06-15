"use client";

import {
  Calendar,
  ShieldAlert,
  HeartPulse,
  Briefcase,
  ChevronRight,
} from "lucide-react";

const notices = [
  {
    title: "Annual Day Celebration",
    date: "12 May 2024",
    icon: Calendar,
  },
  {
    title: "New Attendance Policy",
    date: "10 May 2024",
    icon: ShieldAlert,
  },
  {
    title: "Health Check-up Camp",
    date: "08 May 2024",
    icon: HeartPulse,
  },
  {
    title: "Office Timings Update",
    date: "05 May 2024",
    icon: Briefcase,
  },
];

export default function LatestNoticeCard() {
  return (
    <div
      className="
      bg-white
      border
      border-[#E6EBF5]
      rounded-2xl
      p-5
      shadow-[0_8px_30px_rgb(0,0,0,0.04)]
      h-full
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3
            className="
            text-[18px]
            font-bold
            text-[#0B2A66]
            "
          >
            Latest HR Notices
          </h3>

          <p className="text-xs text-gray-500 mt-1">
            Recent company announcements
          </p>
        </div>

        <button
          className="
          text-[#0A4BAF]
          text-sm
          font-semibold
          hover:text-[#083B89]
          transition
          "
        >
          View All
        </button>
      </div>

      {/* Notices */}
      <div className="space-y-3">
        {notices.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="
              group
              flex
              items-center
              justify-between
              p-3
              rounded-xl
              border
              border-transparent
              hover:border-[#DCE5F5]
              hover:bg-[#F8FAFF]
              transition-all
              duration-300
              cursor-pointer
              "
            >
              <div className="flex items-center gap-3">
                {/* Icon */}
                <div
                  className="
                  h-11
                  w-11
                  rounded-xl
                  bg-[#EEF4FF]
                  flex
                  items-center
                  justify-center
                  shadow-sm
                  "
                >
                  <Icon
                    size={18}
                    className="text-[#0A4BAF]"
                  />
                </div>

                {/* Text */}
                <div>
                  <h4
                    className="
                    text-sm
                    font-semibold
                    text-[#111827]
                    "
                  >
                    {item.title}
                  </h4>

                  <p
                    className="
                    text-xs
                    text-gray-500
                    mt-1
                    "
                  >
                    {item.date}
                  </p>
                </div>
              </div>

              <ChevronRight
                size={18}
                className="
                text-gray-400
                opacity-0
                group-hover:opacity-100
                group-hover:translate-x-1
                transition-all
                "
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}