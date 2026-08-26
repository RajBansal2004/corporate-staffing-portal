"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import {
    ArrowLeft,
    Bell,
    CalendarDays,
    Check,
    Clock3,
    FileText,
    Loader2,
    Megaphone,
    UserPlus,
    Wallet,
    ExternalLink,
    Trash2,
} from "lucide-react";

import { toast } from "sonner";

import {
    getNotification,
    markNotificationAsRead,
    deleteNotification,
} from "../../../services/notification.service";


// =====================================================
// ICON
// =====================================================

const getNotificationIcon = (type) => {

    switch (type) {

        case "NOTICE":
            return Megaphone;

        case "LEAVE":
            return CalendarDays;

        case "ATTENDANCE":
            return Clock3;

        case "SALARY":
            return Wallet;

        case "DOCUMENT":
            return FileText;

        case "JOINING":
            return UserPlus;

        default:
            return Bell;
    }
};


// =====================================================
// TYPE LABEL
// =====================================================

const getTypeLabel = (type) => {

    switch (type) {

        case "NOTICE":
            return "HR Notice";

        case "LEAVE":
            return "Leave";

        case "ATTENDANCE":
            return "Attendance";

        case "SALARY":
            return "Salary";

        case "DOCUMENT":
            return "Document";

        case "JOINING":
            return "Joining";

        case "GENERAL":
            return "General";

        default:
            return "Notification";
    }
};


// =====================================================
// DATE
// =====================================================

const formatDate = (value) => {

    if (!value) {
        return "-";
    }

    return new Date(value).toLocaleString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        }
    );
};


// =====================================================
// PAGE
// =====================================================

export default function NotificationDetailPage() {

    const router = useRouter();

    const params = useParams();

    const id = params?.id;


    const [notification, setNotification] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [deleting, setDeleting] =
        useState(false);


    // =====================================================
    // LOAD
    // =====================================================

    useEffect(() => {

        if (!id) {
            return;
        }

        loadNotification();

    }, [id]);


    const loadNotification = async () => {

        try {

            setLoading(true);


            const response =
                await getNotification(id);


            const data =
                response?.data;


            if (!data) {

                toast.error(
                    "Notification not found."
                );

                router.push(
                    "/employee/notifications"
                );

                return;
            }


            setNotification(data);


            // =================================================
            // MARK READ
            // =================================================

            if (!data.isRead) {

                try {

                    await markNotificationAsRead(
                        data._id
                    );

                    setNotification(
                        (previous) =>
                            previous
                                ? {
                                      ...previous,
                                      isRead: true,
                                      readAt:
                                          new Date().toISOString(),
                                  }
                                : previous
                    );

                } catch (readError) {

                    console.error(
                        "MARK READ ERROR:",
                        readError
                    );

                }

            }

        } catch (error) {

            console.error(
                "GET NOTIFICATION ERROR:",
                error
            );


            toast.error(
                error.response?.data?.message ||
                "Unable to load notification."
            );


            router.push(
                "/employee/notifications"
            );

        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // DELETE
    // =====================================================

    const handleDelete = async () => {

        if (!notification?._id) {
            return;
        }


        try {

            setDeleting(true);


            await deleteNotification(
                notification._id
            );


            toast.success(
                "Notification deleted."
            );


            router.push(
                "/employee/notifications"
            );


            router.refresh();

        } catch (error) {

            console.error(error);


            toast.error(
                error.response?.data?.message ||
                "Unable to delete notification."
            );

        } finally {

            setDeleting(false);

        }

    };


    // =====================================================
    // RELATED ITEM
    // =====================================================

    const handleRelatedItem = () => {

        if (!notification) {
            return;
        }


        const {
            referenceType,
            referenceId,
        } = notification;


        if (
            referenceType === "Notice" &&
            referenceId
        ) {

            router.push(
                `/employee/notifications`
            );

            return;
        }


        if (
            referenceType === "Leave"
        ) {

            router.push(
                "/employee/leaves"
            );

            return;
        }


        if (
            referenceType === "Attendance"
        ) {

            router.push(
                "/employee/attendance"
            );

            return;
        }


        if (
            referenceType === "Salary"
        ) {

            router.push(
                "/employee/salary"
            );

            return;
        }

    };


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div
                className="
                    flex
                    min-h-[500px]
                    items-center
                    justify-center
                "
            >

                <div
                    className="
                        flex
                        items-center
                        gap-2
                        text-sm
                        font-medium
                        text-slate-500
                    "
                >

                    <Loader2
                        size={18}
                        className="
                            animate-spin
                            text-[#0D3B8E]
                        "
                    />

                    Loading notification...

                </div>

            </div>

        );

    }


    // =====================================================
    // NOT FOUND
    // =====================================================

    if (!notification) {

        return (

            <div
                className="
                    flex
                    min-h-[450px]
                    items-center
                    justify-center
                "
            >

                <div
                    className="
                        text-center
                    "
                >

                    <div
                        className="
                            mx-auto
                            flex
                            h-14
                            w-14
                            items-center
                            justify-center
                            rounded-2xl
                            bg-slate-100
                            text-slate-400
                        "
                    >

                        <Bell
                            size={24}
                        />

                    </div>


                    <h2
                        className="
                            mt-4
                            text-base
                            font-bold
                            text-slate-800
                        "
                    >
                        Notification not found
                    </h2>


                    <button
                        type="button"
                        onClick={() =>
                            router.push(
                                "/employee/notifications"
                            )
                        }
                        className="
                            mt-4
                            text-sm
                            font-semibold
                            text-[#0D3B8E]
                            hover:underline
                        "
                    >
                        Back to notifications
                    </button>

                </div>

            </div>

        );

    }


    const Icon =
        getNotificationIcon(
            notification.type
        );


    return (

        <div
            className="
                w-full
                space-y-5
                pb-8
            "
        >

            {/* =================================================
                TOP BAR
            ================================================= */}

            <div
                className="
                    flex
                    flex-col
                    gap-3
                    sm:flex-row
                    sm:items-center
                    sm:justify-between
                "
            >

                <button
                    type="button"
                    onClick={() =>
                        router.push(
                            "/employee/notifications"
                        )
                    }
                    className="
                        inline-flex
                        w-fit
                        items-center
                        gap-2
                        rounded-xl
                        border
                        border-slate-200
                        bg-white
                        px-3.5
                        py-2.5
                        text-xs
                        font-semibold
                        text-slate-600
                        shadow-sm
                        transition
                        hover:border-blue-100
                        hover:bg-blue-50
                        hover:text-[#0D3B8E]
                    "
                >

                    <ArrowLeft
                        size={15}
                    />

                    Back to Notifications

                </button>


                <button
                    type="button"
                    disabled={deleting}
                    onClick={handleDelete}
                    className="
                        inline-flex
                        w-fit
                        items-center
                        gap-2
                        rounded-xl
                        border
                        border-red-100
                        bg-white
                        px-3.5
                        py-2.5
                        text-xs
                        font-semibold
                        text-red-500
                        shadow-sm
                        transition
                        hover:bg-red-50
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                    "
                >

                    {deleting ? (

                        <Loader2
                            size={15}
                            className="animate-spin"
                        />

                    ) : (

                        <Trash2
                            size={15}
                        />

                    )}

                    Delete

                </button>

            </div>


            {/* =================================================
                MAIN CARD
            ================================================= */}

            <div
                className="
                    overflow-hidden
                    rounded-3xl
                    border
                    border-slate-200/80
                    bg-white
                    shadow-[0_8px_35px_rgba(15,23,42,0.06)]
                "
            >

                {/* =================================================
                    HEADER
                ================================================= */}

                <div
                    className="
                        border-b
                        border-slate-100
                        bg-slate-50/60
                        px-5
                        py-6
                        sm:px-8
                        sm:py-8
                    "
                >

                    <div
                        className="
                            flex
                            items-start
                            gap-4
                        "
                    >

                        {/* ICON */}

                        <div
                            className="
                                flex
                                h-12
                                w-12
                                shrink-0
                                items-center
                                justify-center
                                rounded-2xl
                                bg-[#0D3B8E]
                                text-white
                                shadow-[0_7px_20px_rgba(13,59,142,0.22)]
                            "
                        >

                            <Icon
                                size={22}
                            />

                        </div>


                        {/* TITLE */}

                        <div
                            className="
                                min-w-0
                                flex-1
                            "
                        >

                            <div
                                className="
                                    flex
                                    flex-wrap
                                    items-center
                                    gap-2
                                "
                            >

                                <span
                                    className="
                                        rounded-full
                                        bg-blue-50
                                        px-2.5
                                        py-1
                                        text-[10px]
                                        font-bold
                                        uppercase
                                        tracking-wide
                                        text-[#0D3B8E]
                                        ring-1
                                        ring-blue-100
                                    "
                                >
                                    {getTypeLabel(
                                        notification.type
                                    )}
                                </span>


                                {notification.isRead && (

                                    <span
                                        className="
                                            inline-flex
                                            items-center
                                            gap-1
                                            rounded-full
                                            bg-emerald-50
                                            px-2.5
                                            py-1
                                            text-[10px]
                                            font-semibold
                                            text-emerald-600
                                        "
                                    >

                                        <Check
                                            size={11}
                                        />

                                        Read

                                    </span>

                                )}

                            </div>


                            <h1
                                className="
                                    mt-3
                                    text-xl
                                    font-bold
                                    leading-7
                                    tracking-tight
                                    text-slate-900
                                    sm:text-2xl
                                    sm:leading-8
                                "
                            >
                                {notification.title}
                            </h1>


                            <div
                                className="
                                    mt-2
                                    flex
                                    flex-wrap
                                    items-center
                                    gap-x-4
                                    gap-y-1
                                    text-xs
                                    font-medium
                                    text-slate-400
                                "
                            >

                                <span
                                    className="
                                        inline-flex
                                        items-center
                                        gap-1.5
                                    "
                                >

                                    <Clock3
                                        size={13}
                                    />

                                    {formatDate(
                                        notification.createdAt
                                    )}

                                </span>


                                {notification.readAt && (

                                    <span
                                        className="
                                            inline-flex
                                            items-center
                                            gap-1.5
                                        "
                                    >

                                        <Check
                                            size={13}
                                            className="
                                                text-emerald-500
                                            "
                                        />

                                        Read{" "}
                                        {formatDate(
                                            notification.readAt
                                        )}

                                    </span>

                                )}

                            </div>

                        </div>

                    </div>

                </div>


                {/* =================================================
                    MESSAGE
                ================================================= */}

                <div
                    className="
                        px-5
                        py-7
                        sm:px-8
                        sm:py-9
                    "
                >

                    <div
                        className="
                            max-w-4xl
                        "
                    >

                        <p
                            className="
                                whitespace-pre-line
                                text-sm
                                leading-7
                                text-slate-600
                                sm:text-[15px]
                                sm:leading-8
                            "
                        >
                            {notification.message}
                        </p>

                    </div>


                    {/* =================================================
                        RELATED REFERENCE
                    ================================================= */}

                    {notification.referenceId && (
                        <div
                            className="
                                mt-8
                                rounded-2xl
                                border
                                border-blue-100
                                bg-blue-50/50
                                p-4
                                sm:p-5
                            "
                        >

                            <div
                                className="
                                    flex
                                    flex-col
                                    gap-4
                                    sm:flex-row
                                    sm:items-center
                                    sm:justify-between
                                "
                            >

                                <div
                                    className="
                                        flex
                                        items-start
                                        gap-3
                                    "
                                >

                                    <div
                                        className="
                                            flex
                                            h-9
                                            w-9
                                            shrink-0
                                            items-center
                                            justify-center
                                            rounded-xl
                                            bg-white
                                            text-[#0D3B8E]
                                            shadow-sm
                                        "
                                    >

                                        <FileText
                                            size={17}
                                        />

                                    </div>


                                    <div>

                                        <p
                                            className="
                                                text-xs
                                                font-bold
                                                text-slate-800
                                            "
                                        >
                                            Related{" "}
                                            {
                                                notification.referenceType
                                            }
                                        </p>


                                        <p
                                            className="
                                                mt-0.5
                                                text-[11px]
                                                text-slate-500
                                            "
                                        >
                                            Open the related record
                                            for more details.
                                        </p>

                                    </div>

                                </div>


                                <button
                                    type="button"
                                    onClick={
                                        handleRelatedItem
                                    }
                                    className="
                                        inline-flex
                                        items-center
                                        justify-center
                                        gap-2
                                        rounded-xl
                                        bg-[#0D3B8E]
                                        px-4
                                        py-2.5
                                        text-xs
                                        font-bold
                                        text-white
                                        shadow-sm
                                        transition
                                        hover:bg-[#092B6B]
                                        active:scale-[0.98]
                                    "
                                >

                                    Open{" "}
                                    {
                                        notification.referenceType
                                    }

                                    <ExternalLink
                                        size={14}
                                    />

                                </button>

                            </div>

                        </div>
                    )}

                </div>

            </div>

        </div>
    );
}