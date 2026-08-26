"use client";

import NotificationPage from "../../components/common/notifications/NotificationPage";


export default function EmployeeNotificationsPage() {

    return (
        <NotificationPage
            title="Notifications"
            description="Stay updated with your latest notices and important activities."
            dashboardHref="/employee/dashboard"
            role="employee"
        />
    );

}