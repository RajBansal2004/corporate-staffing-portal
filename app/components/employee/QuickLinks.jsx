"use client";

import {
  ClipboardCheck,
  Download,
  Calendar,
  User,
  Headphones,
} from "lucide-react";

const links = [
  {
    title: "Apply Leave",
    icon: ClipboardCheck,
  },
  {
    title: "Download Payslip",
    icon: Download,
  },
  {
    title: "Attendance Link",
    icon: Calendar,
  },
  {
    title: "Update Profile",
    icon: User,
  },
  {
    title: "Helpdesk",
    icon: Headphones,
  },
];

export default function QuickLinks() {
  return (
    <div className="bg-white border border-[#E5EAF3] rounded-2xl p-5">
      <h3 className="font-bold text-[#0B2A66] mb-4">
        Quick Links
      </h3>

      <div className="space-y-3">
        {links.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={index}
              className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-[#F8FAFD]"
            >
              <Icon
                size={18}
                className="text-[#0A4BAF]"
              />

              <span className="text-sm">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}