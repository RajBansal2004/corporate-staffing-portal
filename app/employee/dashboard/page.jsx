"use client";

import WelcomeCard from "../../components/employee/WelcomeCard";
import LatestNoticeCard from "../../components/employee/LatestNoticeCard";
import QuickLinks from "../../components/employee/QuickLinks";
import LeaveBalance from "../../components/employee/LeaveBalance";
import HelpCard from "../../components/employee/HelpCard";

import useEmployeeDashboard from "../../hooks/useEmployeeDashboard";

export default function EmployeeDashboardPage() {

    const {

        loading,

        dashboard,

        employee

    } = useEmployeeDashboard();

    return (

        <div className="space-y-6">
            {/* Welcome Banner + 4 Stat Cards */}
            <WelcomeCard
                employee={employee}
                dashboard={dashboard}
                loading={loading}
            />

            {/* Middle Row: Latest HR Notices + Quick Links */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <LatestNoticeCard
                        notices={dashboard?.notices || []}
                        loading={loading}
                    />
                </div>

                <div>
                    <QuickLinks />
                </div>
            </div>

            {/* Bottom Row: Leave Balance + Need Help */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                <div className="lg:col-span-2">
                    <LeaveBalance
                        leave={dashboard?.leave}
                        loading={loading}
                    />
                </div>

                <div>
                    <HelpCard employee={employee} />
                </div>
            </div>
        </div>

    );

}