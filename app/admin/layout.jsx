"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

import Sidebar from "../components/layout/Sidebar";
import MobileSidebar from "../components/layout/MobileSidebar";
import DashboardHeader from "../components/employee/DashboardHeader";

import AuthGuard from "../components/AuthGuard";
import RoleGuard from "../components/RoleGuard";

import { Toaster } from "sonner";

export default function AdminLayout({ children }) {

    const [collapsed, setCollapsed] = useState(false);

    const pathname = usePathname();

    const authPages = [
        "/admin/login",
        "/admin/forgot-password",
        "/admin/reset-password",
    ];

    const isAuthPage = authPages.includes(pathname);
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

    return (
        <AuthGuard>
            <RoleGuard role="admin">

                <div className="h-screen flex overflow-hidden bg-[#F5F7FB]">
                    <Sidebar collapsed={collapsed} onToggleCollapse={() => setCollapsed((v) => !v)} />

                    <div
                        className={`flex-1 flex flex-col min-w-0 transition-[margin] duration-300 ${
                            collapsed ? "lg:ml-[84px]" : "lg:ml-[230px]"
                        }`}
                    >
                        <div className="hidden lg:block">
                            <DashboardHeader onToggleSidebar={() => setCollapsed((v) => !v)} />
                        </div>
                        <MobileSidebar />

                        <main
                            className={`
                                flex-1
                                overflow-auto
                                p-5
                                pt-20
                                lg:pt-5
                                bg-[#F5F7FB]
                            `}
                        >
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