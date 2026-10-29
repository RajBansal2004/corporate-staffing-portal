import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {

    const token = req.cookies.get("accessToken")?.value;
    const { pathname } = req.nextUrl;

    // Public Routes
    const publicRoutes = [
        "/",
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

    // Exact Match Only
    if (publicRoutes.includes(pathname)) {

        // Already Logged In
        if (token && pathname === "/login") {
            return NextResponse.redirect(new URL("/", req.url));
        }

        return NextResponse.next();
    }

    // Protected Routes
    if (pathname.startsWith("/admin") && !token) {
        return NextResponse.redirect(
            new URL("/admin/login", req.url)
        );
    }

    if (pathname.startsWith("/employee") && !token) {
        return NextResponse.redirect(
            new URL("/employee/login", req.url)
        );
    }

    if (pathname.startsWith("/candidate") && !token) {
        return NextResponse.redirect(
            new URL("/candidate/login", req.url)
        );
    }

    if (
        (
            pathname.startsWith("/client") ||
            pathname.startsWith("/payroll") ||
            pathname.startsWith("/hr")
        ) &&
        !token
    ) {
        return NextResponse.redirect(
            new URL("/admin/login", req.url)
        );
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/admin/:path*",
        "/employee/:path*",
        "/candidate/:path*",
        "/client/:path*",
        "/payroll/:path*",
        "/hr/:path*",
        "/login",
    ],
};