"use client";

import { CalendarDays, Video } from "lucide-react";

const AVATAR_PALETTE = [
    ["#0D3B8E", "#082F74"],
    ["#2563EB", "#1E40AF"],
    ["#0EA5E9", "#0369A1"],
    ["#7C3AED", "#5B21B6"],
];

export default function UpcomingInterviews({ interviews = [] }) {
    const items = interviews;

    return (
        <div
            className="
                h-full
                rounded-3xl
                border
                border-slate-200/70
                bg-white
                p-6
                shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                transition-shadow
                duration-300
                hover:shadow-[0_16px_32px_-12px_rgba(13,59,142,0.14)]
            "
        >
            <div className="mb-5 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#EEF4FF] to-[#DCE8FF]">
                    <CalendarDays size={16} className="text-[#0D3B8E]" />
                </div>
                <h3 className="text-base font-bold tracking-tight text-slate-900">
                    Upcoming Interviews
                </h3>
            </div>

            {
                items.length ? (
                    <div className="space-y-1">
                        {items.map((item, index) => {
                            const [from, to] = AVATAR_PALETTE[index % AVATAR_PALETTE.length];
                            return (
                                <div
                                    key={item._id || index}
                                    className="flex items-center gap-3 rounded-2xl p-2.5 transition hover:bg-slate-50"
                                >
                                    <div
                                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ring-2 ring-white shadow-sm"
                                        style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
                                    >
                                        {(item.candidateName || "?")
                                            .split(" ")
                                            .map((n) => n[0])
                                            .join("")
                                            .substring(0, 2)
                                            .toUpperCase()}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-semibold text-slate-800">
                                            {item.candidateName}
                                        </p>
                                        <p className="truncate text-xs text-slate-500">
                                            {item.jobTitle}
                                        </p>
                                    </div>

                                    <span className="shrink-0 text-right text-xs font-medium text-slate-400">
                                        {item.scheduledLabel || "-"}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="flex flex-col items-center py-10 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                            <Video size={22} className="text-slate-400" />
                        </div>
                        <p className="mt-3 text-sm font-medium text-slate-500">
                            No Upcoming Interviews
                        </p>
                    </div>
                )
            }
        </div>
    );
}
