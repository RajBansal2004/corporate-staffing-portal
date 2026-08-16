"use client";

import StatCard from "./StatCard";
import {
    Users,
    UserCheck,
    Briefcase,
    FileText,
} from "lucide-react";

export default function StatsGrid({ stats, loading }) {

    const cards = [
        {
            title: "Employees",
            value: stats?.totalEmployees || 0,
            icon: Users,
            color: "blue",
            trend: "+12% this month",
            href: "/admin/employees",
            sparkline: [18, 16, 21, 20, 25, 23, 28, 26, 31, 29],
        },
        {
            title: "Candidates",
            value: stats?.totalCandidates || 0,
            icon: UserCheck,
            color: "green",
            trend: "+8% this month",
            href: "/admin/candidates",
            sparkline: [20, 22, 19, 24, 23, 27, 25, 29, 28, 32],
        },
        {
            title: "Jobs",
            value: stats?.totalJobs || 0,
            icon: Briefcase,
            color: "orange",
            trend: "+4 New Jobs",
            href: "/admin/jobs",
            sparkline: [15, 20, 18, 25, 23, 30, 28, 36, 33, 40],
        },
        {
            title: "Applications",
            value: stats?.totalApplications || 0,
            icon: FileText,
            color: "purple",
            trend: "+21 Applications",
            href: "/admin/applications",
            sparkline: [12, 18, 14, 22, 19, 26, 24, 30, 27, 34],
        },
    ];

    return (
        <section className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
            {cards.map((item, index) => (
                <StatCard
                    key={item.title}
                    {...item}
                    index={index}
                    loading={loading}
                />
            ))}
        </section>
    );
}