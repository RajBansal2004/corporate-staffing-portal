"use client";

import { usePathname } from "next/navigation";

import Sidebar from "../components/layout/Sidebar";
import MobileSidebar from "../components/layout/MobileSidebar";
import DashboardHeader from "../components/employee/DashboardHeader";

import AuthGuard from "../components/AuthGuard";
import RoleGuard from "../components/RoleGuard";

import { Toaster } from "sonner";

export default function AdminLayout({ children }) {

    const pathname = usePathname();

    const isDashboard = pathname === "/admin/dashboard";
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

                <div className="h-screen flex overflow-hidden">
                    <Sidebar />

                    <div className="flex-1 lg:ml-[230px] flex flex-col min-w-0">
                        <div className="hidden lg:block">
                            <DashboardHeader />
                        </div>
                        <MobileSidebar />

                        <main
                            className={`
                                flex-1
                                overflow-auto
                                p-5
                                ${isDashboard ? "bg-[#F5F7FB]" : "bg-white"}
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