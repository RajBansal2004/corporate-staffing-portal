"use client";

import { useState } from "react";
import { useSelector } from "react-redux";

import useDashboard from "../../hooks/useDashboard";

import StatsGrid from "../../components/admin/dashboard/StatsGrid";
import WebsiteVisitors from "../../components/admin/dashboard/WebsiteVisitors";
import ApplicationChart from "../../components/admin/dashboard/ApplicationChart";
import QuickActions from "../../components/admin/dashboard/QuickActions";
import TodaysOverview from "../../components/admin/dashboard/TodaysOverview";
import RecentActivity from "../../components/admin/dashboard/RecentActivity";
import EmployeeOverview from "../../components/admin/dashboard/EmployeeOverview";
import UpcomingInterviews from "../../components/admin/dashboard/UpcomingInterviews";
import DatePickerButton from "../../components/admin/dashboard/DatePickerButton";

function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
}

export default function DashboardPage() {

    const {

        dashboard,

        loading,

    } = useDashboard();

    const user = useSelector((state) => state.auth.user);

    const [selectedDate, setSelectedDate] = useState(new Date());

    return (

        <div className="space-y-6">

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                <div>

                    <h1 className="flex flex-wrap items-center gap-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px]">

                        <span>{getGreeting()}, {user?.name || "Admin"}</span>

                        <span className="inline-block shrink-0">👋</span>

                    </h1>

                    <p className="mt-1 text-sm text-slate-500">

                        Here's what's happening across your organization today.

                    </p>

                </div>

                <DatePickerButton value={selectedDate} onChange={setSelectedDate} />

            </div>

            <StatsGrid
                stats={dashboard?.stats}
                loading={loading}
            />

            <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">

                {/* Left column — charts */}
                <div className="min-w-0">

                    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.4fr_1fr]">

                        <WebsiteVisitors
                            visitors={dashboard?.websiteVisitors || 0}
                            chartData={dashboard?.visitorChart || []}
                        />

                        <EmployeeOverview statusBreakdown={dashboard?.applicationStatusBreakdown || []} />

                    </div>

                </div>

                {/* Right column — quick actions */}
                <div className="flex h-full flex-col gap-6">

                    <QuickActions />

                </div>

            </div>

            {/* Full-width row — activity, interviews, applications, today's overview */}
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 xl:grid-cols-4">

                <RecentActivity
                    applications={dashboard?.recentApplications || []}
                    leads={dashboard?.recentLeads || []}
                />

                <UpcomingInterviews interviews={dashboard?.upcomingInterviews || []} />

                <ApplicationChart applications={dashboard?.recentApplications || []} />

                <TodaysOverview overview={dashboard?.todaysOverview} />

            </div>

            <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-400 sm:flex-row">

                <p>© {new Date().getFullYear()} SV Infratech. All rights reserved.</p>

                <p>
                    Made with <span className="text-red-500">❤️</span> by SV Infratech
                </p>

            </div>

        </div>

    );

}
