"use client";

import NotificationPage from "../../components/common/notifications/NotificationPage";


export default function AdminNotificationsPage() {

    return (
        <NotificationPage
            title="Notifications"
            description="View system updates and important notifications."
            dashboardHref="/admin/dashboard"
            role="admin"
        />
    );

}