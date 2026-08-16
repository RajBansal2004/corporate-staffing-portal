"use client";

import { usePathname } from "next/navigation";
import { Toaster } from "sonner";
import AuthGuard from "../components/AuthGuard";
import RoleGuard from "../components/RoleGuard";
import Sidebar from "../components/layout/Sidebar";
import DashboardHeader from "../components/employee/DashboardHeader";
import MobileSidebar from "../components/layout/MobileSidebar";

export default function CandidateLayout({
    children,
}) {

    const pathname = usePathname();

    const authPages = [
        "/candidate/login",
        "/candidate/register",
        "/candidate/forgot-password",
        "/candidate/reset-password",
    ];

    const isAuthPage = authPages.includes(pathname);

    // Login/Register Pages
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

            <RoleGuard role="candidate">

                <div className="h-screen flex overflow-hidden bg-[#F5F7FB]">

                    {/* Desktop Sidebar */}
                    <Sidebar/>

                    {/* Main Area */}
                    <div className="flex-1 lg:ml-[230px] flex flex-col min-w-0">

                        {/* Desktop Header */}
                        <div className="hidden lg:block">
                            <DashboardHeader/>
                        </div>

                        {/* Mobile Header */}
                        <MobileSidebar/>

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