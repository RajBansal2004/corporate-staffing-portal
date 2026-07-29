"use client";

import useDashboard from "../../hooks/useDashboard";

import StatsGrid from "../../components/admin/dashboard/StatsGrid";
import WebsiteVisitors from "../../components/admin/dashboard/WebsiteVisitors";
import ApplicationChart from "../../components/admin/dashboard/ApplicationChart";
import RecentApplications from "../../components/admin/dashboard/RecentApplications";
import RecentLeads from "../../components/admin/dashboard/RecentLeads";

export default function DashboardPage() {

    const {

        dashboard,

        loading,

    } = useDashboard();

    return (

        <div className="space-y-7">

            <div>

                <h1 className="text-3xl font-bold text-[#162A5C]">

                    Dashboard

                </h1>

            </div>

            <StatsGrid

                stats={dashboard?.stats}

                loading={loading}

            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                <WebsiteVisitors visitors={dashboard?.websiteVisitors || 0}
                    chartData={dashboard?.visitorChart || []} />

                <ApplicationChart applications={dashboard?.recentApplications || []} />

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                <RecentLeads

                    leads={dashboard?.recentLeads || []}

                    loading={loading}

                />

                <RecentApplications

                    applications={dashboard?.recentApplications || []}

                    loading={loading}

                />

            </div>

        </div>

    );

}