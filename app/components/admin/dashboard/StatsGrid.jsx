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
        },
        {
            title: "Candidates",
            value: stats?.totalCandidates || 0,
            icon: UserCheck,
            color: "green",
            trend: "+8% this month",
        },
        {
            title: "Jobs",
            value: stats?.totalJobs || 0,
            icon: Briefcase,
            color: "orange",
            trend: "+4 New Jobs",
        },
        {
            title: "Applications",
            value: stats?.totalApplications || 0,
            icon: FileText,
            color: "purple",
            trend: "+21 Applications",
        },
    ];

    return (
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {cards.map((item) => (
                <StatCard
                    key={item.title}
                    {...item}
                    loading={loading}
                />
            ))}
        </section>
    );
}