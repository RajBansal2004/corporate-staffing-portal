"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Toaster } from "sonner";
import AuthGuard from "../components/AuthGuard";
import RoleGuard from "../components/RoleGuard";
import Sidebar from "../components/layout/Sidebar";
import DashboardHeader from "../components/employee/DashboardHeader";
import MobileSidebar from "../components/layout/MobileSidebar";

export default function EmployeeLayout({
    children,
}) {
    const [collapsed, setCollapsed] = useState(false);
    const pathname = usePathname();

    const authPages = [
        "/employee/login",
        "/employee/forgot-password",
        "/employee/reset-password",
    ];

    const isAuthPage = authPages.includes(pathname);

    // Login / Forgot Password Pages
    if (isAuthPage) {
        return (
            <>
                {children}

                <Toaster
                    richColors
                    position="top-right"
                    duration={3000}
                    closeButton
                />
            </>
        );
    }

    // Dashboard Pages
    return (
        <AuthGuard>
            <RoleGuard role="employee">
                <div className="h-screen flex overflow-hidden bg-[#F5F7FB]">
                    {/* Desktop Sidebar */}
                    <Sidebar
                        collapsed={collapsed}
                        onToggleCollapse={() => setCollapsed((v) => !v)}
                    />

                    {/* Main Area */}
                    <div
                        className={`flex-1 flex flex-col min-w-0 transition-[margin] duration-300 ${
                            collapsed ? "lg:ml-[84px]" : "lg:ml-[230px]"
                        }`}
                    >
                        {/* Desktop Header */}
                        <div className="hidden lg:block">
                            <DashboardHeader
                                onToggleSidebar={() => setCollapsed((v) => !v)}
                            />
                        </div>

                        {/* Mobile Header */}
                        <MobileSidebar />

                        {/* Page Content */}
                        <main className="flex-1 overflow-y-auto p-5 pt-20 lg:pt-5">
                            {children}
                        </main>

                        <Toaster
                            richColors
                            position="top-right"
                            duration={3000}
                            closeButton
                        />
                    </div>
                </div>
            </RoleGuard>
        </AuthGuard>
    );
}