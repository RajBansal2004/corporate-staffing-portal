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

            <WelcomeCard
                employee={employee}
                dashboard={dashboard}
                loading={loading}
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                <div className="lg:col-span-2">

                    <LatestNoticeCard
                        notices={dashboard?.notices || []}
                        loading={loading}
                    />

                </div>

                <QuickLinks />

            </div>

            <LeaveBalance
                leave={dashboard?.leave}
                loading={loading}
            />

            <HelpCard
                employee={employee}
            />

        </div>

    );

}