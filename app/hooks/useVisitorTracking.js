"use client";

import {
    useEffect,
} from "react";

import api from "../lib/api";


// =====================================================
// GET / CREATE VISITOR ID
// =====================================================

const getVisitorId = () => {

    if (
        typeof window === "undefined"
    ) {
        return null;
    }


    let visitorId =
        localStorage.getItem(
            "website_visitor_id"
        );


    if (!visitorId) {

        visitorId =
            crypto.randomUUID();

        localStorage.setItem(
            "website_visitor_id",
            visitorId
        );

    }


    return visitorId;
};


// =====================================================
// GET / CREATE SESSION ID
// =====================================================

const getSessionId = () => {

    if (
        typeof window === "undefined"
    ) {
        return null;
    }


    let sessionId =
        sessionStorage.getItem(
            "website_session_id"
        );


    if (!sessionId) {

        sessionId =
            crypto.randomUUID();

        sessionStorage.setItem(
            "website_session_id",
            sessionId
        );

    }


    return sessionId;
};


// =====================================================
// TRACK VISITOR
// =====================================================

const trackVisitor = async () => {

    try {

        const visitorId =
            getVisitorId();


        const sessionId =
            getSessionId();


        if (
            !visitorId ||
            !sessionId
        ) {
            return;
        }


        await api.post(
            "/visitors/track",
            {
                visitorId,

                sessionId,

                page:
                    window.location.pathname,

            }
        );

    } catch (error) {

        /*
         * Analytics failure must never
         * break the public website.
         */

        console.error(
            "Visitor tracking failed:",
            error
        );

    }

};


// =====================================================
// HOOK
// =====================================================

export default function useVisitorTracking() {

    useEffect(() => {

        // Initial visit

        trackVisitor();


        // =================================================
        // HEARTBEAT
        // =================================================

        const interval =
            setInterval(() => {

                trackVisitor();

            }, 60 * 1000);


        // =================================================
        // CLEANUP
        // =================================================

        return () => {

            clearInterval(
                interval
            );

        };

    }, []);

}