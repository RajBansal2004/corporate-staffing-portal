"use client";

import Link from "next/link";
import { UserPlus, FileText, Building2, Activity, ArrowRight } from "lucide-react";

function formatDate(value) {
    if (!value) return "-";
    return new Date(value).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
    });
}

function buildFeed(applications = [], leads = []) {
    const appEvents = applications.map((item) => ({
        id: `app-${item._id}`,
        type: "application",
        title: `${item.candidate?.user?.name || item.candidate?.name || "A candidate"} applied`,
        subtitle: item.job?.title || "-",
        date: item.createdAt,
    }));

    const leadEvents = leads.map((lead) => ({
        id: `lead-${lead._id}`,
        type: "lead",
        title: `New lead: ${lead.company || lead.companyName || "-"}`,
        subtitle: lead.contactPerson || "-",
        date: lead.createdAt,
    }));

    return [...appEvents, ...leadEvents]
        .filter((e) => e.date)
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 6);
}

const ICONS = {
    application: { icon: FileText, tint: "bg-[#EEF4FF] text-[#0D3B8E]" },
    lead: { icon: Building2, tint: "bg-emerald-50 text-emerald-600" },
};

function RecentActivityContent({ feed }) {
    return (
        <>
            <div className="mb-5 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#EEF4FF] to-[#DCE8FF]">
                        <Activity size={16} className="text-[#0D3B8E]" />
                    </div>
                    <h3 className="text-base font-bold leading-snug tracking-tight text-slate-900">
                        Recent Activity
                    </h3>
                </div>

                <Link
                    href="/admin/applications"
                    className="shrink-0 text-xs font-bold text-[#0D3B8E] transition hover:underline"
                >
                    View All
                </Link>
            </div>

            <div className="min-h-0 flex-1">
                {
                    feed.length ? (
                        <div className="space-y-1">
                            {feed.map((event) => {
                                const { icon: Icon, tint } = ICONS[event.type] || ICONS.application;
                                return (
                                    <div
                                        key={event.id}
                                        className="flex items-center gap-3 rounded-2xl p-2.5 transition hover:bg-slate-50"
                                    >
                                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${tint}`}>
                                            <Icon size={16} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="line-clamp-2 text-sm font-semibold leading-snug text-slate-800">
                                                {event.title}
                                            </p>
                                            <p className="truncate text-xs text-slate-500">
                                                {event.subtitle}
                                            </p>
                                        </div>

                                        <span className="shrink-0 self-start text-xs font-medium text-slate-400">
                                            {formatDate(event.date)}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="flex h-full flex-col items-center justify-center text-center">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                                <UserPlus size={22} className="text-slate-400" />
                            </div>
                            <p className="mt-3 text-sm font-medium text-slate-500">
                                No Recent Activity
                            </p>
                            <p className="mt-1 max-w-[220px] text-xs text-slate-400">
                                New applications and leads will show up here as they come in.
                            </p>
                        </div>
                    )
                }
            </div>

            <div className="mt-5">
                <Link
                    href="/admin/applications"
                    className="
                        flex
                        items-center
                        justify-center
                        gap-1.5
                        rounded-xl
                        border
                        border-slate-100
                        py-2.5
                        text-sm
                        font-semibold
                        text-[#0D3B8E]
                        transition
                        hover:border-[#0D3B8E]/20
                        hover:bg-[#EEF4FF]
                    "
                >
                    View All Activity
                    <ArrowRight size={15} />
                </Link>
            </div>
        </>
    );
}

export default function RecentActivity({ applications = [], leads = [], bare = false }) {

    const feed = buildFeed(applications, leads);

    if (bare) return <RecentActivityContent feed={feed} />;

    return (
        <div
            className="
                flex
                h-full
                flex-col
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
            <RecentActivityContent feed={feed} />
        </div>
    );
}
