"use client";

import NotificationPage from "../../components/common/notifications/NotificationPage";


export default function CandidateNotificationsPage() {

    return (
        <NotificationPage
            title="Notifications"
            description="Stay updated with your latest application and account activities."
            dashboardHref="/candidate/dashboard"
            role="candidate"
        />
    );

}