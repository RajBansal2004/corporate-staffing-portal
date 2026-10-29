"use client";

import { useEffect } from "react";

import { useRouter } from "next/navigation";

import { useSelector } from "react-redux";

export default function RoleGuard({

    children,

    role,

}) {

    const router = useRouter();

    const {

        user,

        isAuthenticated,

    } = useSelector(

        (state) => state.auth

    );

    useEffect(() => {

        if (!isAuthenticated) {
            router.replace(
                role === "admin"
                    ? "/admin/login"
                    : role === "employee"
                        ? "/employee/login"
                        : role === "candidate"
                            ? "/candidate/login"
                            : "/"
            );
            return;
        }

        if (

            role &&

            user?.role !== role

        ) {

            router.replace("/");

        }

    }, [

        user,

        role,

        isAuthenticated,

    ]);

    if (!user) {

        return (

            <div className="h-screen flex items-center justify-center">

                Loading...

            </div>

        );

    }

    return children;

}