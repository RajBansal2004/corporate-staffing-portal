"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSelector } from "react-redux";

export default function AuthGuard({ children }) {

    const router = useRouter();
    const pathname = usePathname();

    const {
        user,
        isAuthenticated,
    } = useSelector((state) => state.auth);

    // Public auth pages
    const publicPages = [
        "/login",
        "/admin/login",
        "/admin/forgot-password",
        "/admin/reset-password",
        "/employee/login",
        "/employee/forgot-password",
        "/employee/reset-password",
        "/candidate/login",
        "/candidate/register",
        "/candidate/forgot-password",
        "/candidate/reset-password",
        "/reset-password",
    ];

    const isPublicPage = publicPages.includes(pathname);

    useEffect(() => {

        if (isPublicPage) return;

        if (!isAuthenticated || !user) {

            if (pathname.startsWith("/admin")) {

                router.replace("/admin/login");

            } else if (pathname.startsWith("/employee")) {

                router.replace("/employee/login");

            } else if (pathname.startsWith("/candidate")) {

                router.replace("/candidate/login");

            } else {

                router.replace("/login");

            }

        }

    }, [pathname, isAuthenticated, user]);

    // Public pages should render immediately
    if (isPublicPage) {
        return children;
    }

    // Waiting for auth state
    if (!user) {

        return (

            <div className="h-screen flex items-center justify-center">

                Loading...

            </div>

        );

    }

    return children;
}