"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

import {
    Bell,
    Check,
    CheckCheck,
    Clock3,
    FileText,
    Inbox,
    Loader2,
    Megaphone,
    CalendarDays,
    Wallet,
    UserPlus,
    Trash2,
    ArrowLeft,
    ChevronLeft,
    ChevronRight,
    Sparkles,
} from "lucide-react";

import { toast } from "sonner";

import {
    getNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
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
    if (!value) return "";

    return new Date(value).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};


// =====================================================
// COMPONENT
// =====================================================

export default function NotificationPage({
    title = "Notifications",
    description =
        "Stay updated with important company announcements and activities.",
    dashboardHref = "/dashboard",
    role = "employee",
}) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const noticeId = searchParams.get("noticeId");

    // =====================================================
    // STATE
    // =====================================================

    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [markingAll, setMarkingAll] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const [filter, setFilter] = useState("all");
    const [selectedId, setSelectedId] = useState(null);


    // =====================================================
    // LOAD
    // =====================================================

    const loadNotifications = async () => {
        try {
            setLoading(true);

            const response = await getNotifications(
                page,
                10,
                {
                    unread: filter === "unread",
                }
            );

            const list = Array.isArray(response.data)
                ? response.data
                : [];

            setNotifications(list);
            setTotalPages(response.totalPages || 1);

        } catch (error) {
            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to load notifications."
            );

        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        loadNotifications();
    }, [page, filter]);


    // =====================================================
    // AUTO SELECT NOTICE
    // =====================================================

    useEffect(() => {
        if (!noticeId || !notifications.length) {
            return;
        }

        const relatedNotification = notifications.find(
            (item) =>
                String(item.referenceId) === String(noticeId)
        );

        if (!relatedNotification) {
            return;
        }

        setSelectedId(relatedNotification._id);

        if (!relatedNotification.isRead) {
            markNotificationAsRead(
                relatedNotification._id
            )
                .then(() => {
                    setNotifications((previous) =>
                        previous.map((item) =>
                            item._id === relatedNotification._id
                                ? {
                                    ...item,
                                    isRead: true,
                                    readAt:
                                        new Date().toISOString(),
                                }
                                : item
                        )
                    );
                })
                .catch((error) => {
                    console.error(error);
                });
        }

        setTimeout(() => {
            document
                .getElementById(
                    `notification-${relatedNotification._id}`
                )
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                });
        }, 150);

    }, [noticeId, notifications]);


    // =====================================================
    // MARK READ
    // =====================================================

    const handleMarkRead = async (notification) => {
        try {
            setSelectedId(notification._id);

            if (!notification.isRead) {
                await markNotificationAsRead(
                    notification._id
                );

                setNotifications((previous) =>
                    previous.map((item) =>
                        item._id === notification._id
                            ? {
                                ...item,
                                isRead: true,
                                readAt:
                                    new Date().toISOString(),
                            }
                            : item
                    )
                );
            }

            handleReference(notification);

        } catch (error) {
            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to update notification."
            );
        }
    };


    // =====================================================
    // REFERENCE
    // =====================================================

    const handleReference = (notification) => {
        const {
            referenceType,
            referenceId,
        } = notification;

        if (
            referenceType === "Notice" &&
            referenceId
        ) {
            router.push(
                `/${role}/notifications/${notification._id}`
            );

            return;
        }

        if (referenceType === "Leave") {
            router.push(`/${role}/leaves`);
            return;
        }

        if (referenceType === "Attendance") {
            router.push(`/${role}/attendance`);
            return;
        }

        if (referenceType === "Salary") {
            router.push(`/${role}/salary`);
            return;
        }
    };


    // =====================================================
    // MARK ALL
    // =====================================================

    const handleMarkAllRead = async () => {
        const hasUnread = notifications.some(
            (item) => !item.isRead
        );

        if (!hasUnread) {
            return;
        }

        try {
            setMarkingAll(true);

            await markAllNotificationsAsRead();

            setNotifications((previous) =>
                previous.map((item) => ({
                    ...item,
                    isRead: true,
                    readAt:
                        item.readAt ||
                        new Date().toISOString(),
                }))
            );

            toast.success(
                "All notifications marked as read."
            );

        } catch (error) {
            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to mark notifications as read."
            );

        } finally {
            setMarkingAll(false);
        }
    };


    // =====================================================
    // DELETE
    // =====================================================

    const handleDelete = async (id) => {
        try {
            setDeletingId(id);

            await deleteNotification(id);

            setNotifications((previous) =>
                previous.filter(
                    (item) => item._id !== id
                )
            );

            if (selectedId === id) {
                setSelectedId(null);
            }

            toast.success(
                "Notification deleted."
            );

        } catch (error) {
            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to delete notification."
            );

        } finally {
            setDeletingId(null);
        }
    };


    // =====================================================
    // FILTER
    // =====================================================

    const changeFilter = (value) => {
        setPage(1);
        setFilter(value);
    };


    // =====================================================
    // COUNTS
    // =====================================================

    const unreadCount = notifications.filter(
        (item) => !item.isRead
    ).length;


    const totalCount = notifications.length;


    // =====================================================
    // RENDER
    // =====================================================

    return (
        <div className="w-full space-y-5 pb-6 sm:space-y-6">

            {/* =================================================
                PREMIUM HEADER
            ================================================= */}

            <section
                className="
                    relative
                    overflow-hidden
                    rounded-3xl
                    border
                    border-slate-200/80
                    bg-white
                    shadow-[0_10px_40px_rgba(15,23,42,0.06)]
                "
            >

                {/* Background glow */}

                <div
                    className="
                        pointer-events-none
                        absolute
                        -right-20
                        -top-24
                        h-72
                        w-72
                        rounded-full
                        bg-blue-100/70
                        blur-3xl
                    "
                />

                <div
                    className="
                        pointer-events-none
                        absolute
                        -bottom-28
                        left-1/3
                        h-64
                        w-64
                        rounded-full
                        bg-indigo-50
                        blur-3xl
                    "
                />


                <div
                    className="
                        relative
                        flex
                        flex-col
                        gap-6
                        p-5
                        sm:p-7
                        lg:flex-row
                        lg:items-center
                        lg:justify-between
                    "
                >

                    {/* LEFT */}

                    <div
                        className="
                            flex
                            min-w-0
                            items-center
                            gap-4
                        "
                    >

                        <div
                            className="
                                relative
                                flex
                                h-12
                                w-12
                                shrink-0
                                items-center
                                justify-center
                                rounded-2xl
                                bg-[#0D3B8E]
                                text-white
                                shadow-[0_8px_25px_rgba(13,59,142,0.25)]
                                sm:h-14
                                sm:w-14
                            "
                        >

                            <Bell
                                size={23}
                                strokeWidth={2}
                            />

                            <span
                                className="
                                    absolute
                                    -right-1
                                    -top-1
                                    flex
                                    h-5
                                    w-5
                                    items-center
                                    justify-center
                                    rounded-full
                                    border-2
                                    border-white
                                    bg-blue-500
                                "
                            >
                                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                            </span>

                        </div>


                        <div className="min-w-0">

                            <div
                                className="
                                    flex
                                    flex-wrap
                                    items-center
                                    gap-2.5
                                "
                            >

                                <h1
                                    className="
                                        text-xl
                                        font-bold
                                        tracking-tight
                                        text-slate-900
                                        sm:text-2xl
                                    "
                                >
                                    {title}
                                </h1>


                                {unreadCount > 0 && (
                                    <span
                                        className="
                                            inline-flex
                                            items-center
                                            gap-1.5
                                            rounded-full
                                            bg-blue-50
                                            px-2.5
                                            py-1
                                            text-[10px]
                                            font-bold
                                            text-[#0D3B8E]
                                            ring-1
                                            ring-blue-100
                                            sm:text-[11px]
                                        "
                                    >
                                        <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                                        {unreadCount} unread
                                    </span>
                                )}

                            </div>


                            <p
                                className="
                                    mt-1.5
                                    max-w-xl
                                    text-xs
                                    leading-5
                                    text-slate-500
                                    sm:text-sm
                                "
                            >
                                {description}
                            </p>

                        </div>

                    </div>


                    {/* MARK ALL */}

                    {unreadCount > 0 && (
                        <button
                            type="button"
                            disabled={markingAll}
                            onClick={handleMarkAllRead}
                            className="
                                inline-flex
                                w-full
                                items-center
                                justify-center
                                gap-2
                                rounded-xl
                                border
                                border-blue-100
                                bg-blue-50
                                px-4
                                py-2.5
                                text-xs
                                font-bold
                                text-[#0D3B8E]
                                shadow-sm
                                transition
                                duration-200
                                hover:border-blue-200
                                hover:bg-blue-100
                                active:scale-[0.98]
                                disabled:cursor-not-allowed
                                disabled:opacity-60
                                sm:w-auto
                            "
                        >

                            {markingAll ? (
                                <Loader2
                                    size={15}
                                    className="animate-spin"
                                />
                            ) : (
                                <CheckCheck size={15} />
                            )}

                            Mark all as read

                        </button>
                    )}

                </div>


                {/* HEADER STATS */}

                <div
                    className="
                        relative
                        grid
                        grid-cols-2
                        border-t
                        border-slate-100
                        bg-slate-50/60
                    "
                >

                    <div className="px-5 py-3.5 sm:px-7">

                        <p
                            className="
                                text-[10px]
                                font-semibold
                                uppercase
                                tracking-wider
                                text-slate-400
                            "
                        >
                            Showing
                        </p>

                        <p
                            className="
                                mt-0.5
                                text-sm
                                font-bold
                                text-slate-800
                            "
                        >
                            {totalCount} notifications
                        </p>

                    </div>


                    <div
                        className="
                            border-l
                            border-slate-100
                            px-5
                            py-3.5
                            sm:px-7
                        "
                    >

                        <p
                            className="
                                text-[10px]
                                font-semibold
                                uppercase
                                tracking-wider
                                text-slate-400
                            "
                        >
                            Status
                        </p>

                        <p
                            className="
                                mt-0.5
                                text-sm
                                font-bold
                                text-slate-800
                            "
                        >
                            {unreadCount > 0
                                ? `${unreadCount} need attention`
                                : "All caught up"
                            }
                        </p>

                    </div>

                </div>

            </section>


            {/* =================================================
                TOOLBAR
            ================================================= */}

            <section
                className="
                    flex
                    flex-col
                    gap-3
                    rounded-2xl
                    border
                    border-slate-200/80
                    bg-white
                    p-2
                    shadow-[0_4px_20px_rgba(15,23,42,0.04)]
                    sm:flex-row
                    sm:items-center
                    sm:justify-between
                "
            >

                {/* FILTER */}

                <div
                    className="
                        flex
                        w-full
                        items-center
                        rounded-xl
                        bg-slate-100/80
                        p-1
                        sm:w-auto
                    "
                >

                    <FilterButton
                        active={filter === "all"}
                        onClick={() =>
                            changeFilter("all")
                        }
                    >
                        All
                    </FilterButton>


                    <FilterButton
                        active={filter === "unread"}
                        onClick={() =>
                            changeFilter("unread")
                        }
                    >
                        Unread
                        {unreadCount > 0 && (
                            <span
                                className="
                                    ml-1.5
                                    rounded-full
                                    bg-blue-100
                                    px-1.5
                                    py-0.5
                                    text-[9px]
                                "
                            >
                                {unreadCount}
                            </span>
                        )}
                    </FilterButton>

                </div>


                {/* BACK */}

                <button
                    type="button"
                    onClick={() =>
                        router.push(dashboardHref)
                    }
                    className="
                        inline-flex
                        w-full
                        items-center
                        justify-center
                        gap-2
                        rounded-xl
                        px-4
                        py-2.5
                        text-xs
                        font-semibold
                        text-slate-500
                        transition
                        hover:bg-slate-100
                        hover:text-slate-800
                        active:scale-[0.98]
                        sm:w-auto
                    "
                >
                    <ArrowLeft size={15} />

                    Back to dashboard

                </button>

            </section>


            {/* =================================================
                LIST
            ================================================= */}

            {loading ? (
                <LoadingState />
            ) : notifications.length === 0 ? (
                <EmptyState />
            ) : (
                <div className="space-y-3">

                    {notifications.map(
                        (notification) => (
                            <NotificationItem
                                key={notification._id}
                                notification={notification}
                                selected={
                                    selectedId ===
                                    notification._id
                                }
                                deleting={
                                    deletingId ===
                                    notification._id
                                }
                                onRead={
                                    handleMarkRead
                                }
                                onDelete={
                                    handleDelete
                                }
                            />
                        )
                    )}

                </div>
            )}


            {/* =================================================
                PAGINATION
            ================================================= */}

            {totalPages > 1 && (
                <div
                    className="
                        flex
                        items-center
                        justify-center
                        gap-2
                        pt-2
                    "
                >

                    <button
                        type="button"
                        disabled={page <= 1}
                        onClick={() =>
                            setPage(
                                (value) =>
                                    value - 1
                            )
                        }
                        className="
                            inline-flex
                            h-10
                            items-center
                            gap-1.5
                            rounded-xl
                            border
                            border-slate-200
                            bg-white
                            px-3
                            text-[11px]
                            font-semibold
                            text-slate-600
                            shadow-sm
                            transition
                            hover:border-slate-300
                            hover:bg-slate-50
                            disabled:cursor-not-allowed
                            disabled:opacity-40
                            sm:px-3.5
                            sm:text-xs
                        "
                    >
                        <ChevronLeft size={15} />

                        Previous

                    </button>


                    <span
                        className="
                            inline-flex
                            h-10
                            min-w-16
                            items-center
                            justify-center
                            rounded-xl
                            bg-[#0D3B8E]
                            px-4
                            text-[11px]
                            font-bold
                            text-white
                            shadow-[0_5px_15px_rgba(13,59,142,0.20)]
                            sm:text-xs
                        "
                    >
                        {page} / {totalPages}
                    </span>


                    <button
                        type="button"
                        disabled={
                            page >= totalPages
                        }
                        onClick={() =>
                            setPage(
                                (value) =>
                                    value + 1
                            )
                        }
                        className="
                            inline-flex
                            h-10
                            items-center
                            gap-1.5
                            rounded-xl
                            border
                            border-slate-200
                            bg-white
                            px-3
                            text-[11px]
                            font-semibold
                            text-slate-600
                            shadow-sm
                            transition
                            hover:border-slate-300
                            hover:bg-slate-50
                            disabled:cursor-not-allowed
                            disabled:opacity-40
                            sm:px-3.5
                            sm:text-xs
                        "
                    >

                        Next

                        <ChevronRight size={15} />

                    </button>

                </div>
            )}

        </div>
    );
}


// =====================================================
// FILTER BUTTON
// =====================================================

function FilterButton({
    active,
    onClick,
    children,
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`
                inline-flex
                flex-1
                items-center
                justify-center
                rounded-lg
                px-4
                py-2
                text-xs
                font-bold
                transition
                duration-200
                sm:flex-none
                ${
                    active
                        ? "bg-white text-[#0D3B8E] shadow-sm"
                        : "text-slate-500 hover:text-slate-700"
                }
            `}
        >
            {children}
        </button>
    );
}


// =====================================================
// NOTIFICATION ITEM
// =====================================================

function NotificationItem({
    notification,
    selected,
    deleting,
    onRead,
    onDelete,
}) {
    const Icon = getNotificationIcon(
        notification.type
    );

    return (
        <article
            id={`notification-${notification._id}`}
            className={`
                group
                relative
                overflow-hidden
                rounded-2xl
                border
                bg-white
                transition-all
                duration-200
                ${
                    selected
                        ? "border-blue-200 bg-blue-50/30 shadow-[0_10px_35px_rgba(13,59,142,0.10)]"
                        : notification.isRead
                            ? "border-slate-200/80 hover:border-slate-300 hover:shadow-[0_8px_25px_rgba(15,23,42,0.05)]"
                            : "border-blue-100 bg-blue-50/20 hover:border-blue-200 hover:shadow-[0_8px_25px_rgba(13,59,142,0.07)]"
                }
            `}
        >

            {/* Unread accent */}

            {!notification.isRead && (
                <div
                    className="
                        absolute
                        bottom-0
                        left-0
                        top-0
                        w-1
                        bg-[#0D3B8E]
                    "
                />
            )}


            <div
                className="
                    flex
                    items-start
                    gap-3
                    p-4
                    sm:gap-4
                    sm:p-5
                "
            >

                {/* ICON */}

                <div
                    className={`
                        flex
                        h-10
                        w-10
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        transition
                        sm:h-11
                        sm:w-11
                        sm:rounded-2xl
                        ${
                            !notification.isRead
                                ? "bg-[#0D3B8E] text-white shadow-[0_5px_15px_rgba(13,59,142,0.20)]"
                                : "bg-slate-100 text-slate-500"
                        }
                    `}
                >
                    <Icon size={18} />
                </div>


                {/* MAIN */}

                <button
                    type="button"
                    onClick={() =>
                        onRead(notification)
                    }
                    className="
                        min-w-0
                        flex-1
                        text-left
                        outline-none
                    "
                >

                    {/* TITLE */}

                    <div
                        className="
                            flex
                            min-w-0
                            flex-col
                            gap-1.5
                            sm:flex-row
                            sm:items-start
                            sm:justify-between
                            sm:gap-4
                        "
                    >

                        <div
                            className="
                                flex
                                min-w-0
                                items-center
                                gap-2
                            "
                        >

                            <h3
                                className={`
                                    min-w-0
                                    truncate
                                    text-sm
                                    leading-5
                                    ${
                                        !notification.isRead
                                            ? "font-bold text-slate-900"
                                            : "font-semibold text-slate-700"
                                    }
                                `}
                            >
                                {notification.title}
                            </h3>


                            {!notification.isRead && (
                                <span
                                    className="
                                        h-1.5
                                        w-1.5
                                        shrink-0
                                        rounded-full
                                        bg-[#0D3B8E]
                                    "
                                />
                            )}

                        </div>


                        {/* DATE */}

                        <span
                            className="
                                shrink-0
                                text-[10px]
                                font-medium
                                text-slate-400
                                sm:text-[11px]
                            "
                        >
                            {formatDate(
                                notification.createdAt
                            )}
                        </span>

                    </div>


                    {/* TAGS */}

                    <div
                        className="
                            mt-2.5
                            flex
                            flex-wrap
                            items-center
                            gap-1.5
                        "
                    >

                        <span
                            className="
                                inline-flex
                                items-center
                                rounded-full
                                bg-slate-100
                                px-2
                                py-1
                                text-[9px]
                                font-bold
                                uppercase
                                tracking-wide
                                text-slate-500
                            "
                        >
                            {getTypeLabel(
                                notification.type
                            )}
                        </span>


                        {!notification.isRead && (
                            <span
                                className="
                                    inline-flex
                                    items-center
                                    rounded-full
                                    bg-blue-50
                                    px-2
                                    py-1
                                    text-[9px]
                                    font-bold
                                    text-[#0D3B8E]
                                    ring-1
                                    ring-blue-100
                                "
                            >
                                New
                            </span>
                        )}

                    </div>


                    {/* MESSAGE */}

                    <p
                        className="
                            mt-2.5
                            line-clamp-2
                            text-xs
                            leading-5
                            text-slate-500
                            sm:mt-3
                            sm:text-sm
                            sm:leading-6
                        "
                    >
                        {notification.message}
                    </p>


                    {/* FOOTER */}

                    <div
                        className="
                            mt-3
                            flex
                            items-center
                            gap-1.5
                            text-[10px]
                            font-semibold
                            text-slate-400
                            sm:mt-4
                            sm:text-[11px]
                        "
                    >

                        {notification.isRead ? (
                            <>
                                <Check
                                    size={13}
                                    className="text-emerald-500"
                                />

                                Read

                            </>
                        ) : (
                            <>
                                <Clock3 size={12} />

                                Unread

                            </>
                        )}

                    </div>

                </button>


                {/* ACTIONS */}

                <div
                    className="
                        flex
                        shrink-0
                        items-start
                    "
                >

                    {/* READ */}

                    {notification.isRead && (
                        <span
                            className="
                                hidden
                                h-8
                                w-8
                                items-center
                                justify-center
                                rounded-lg
                                text-emerald-500
                                sm:flex
                            "
                            title="Read"
                        >
                            <Check size={16} />
                        </span>
                    )}


                    {/* DELETE */}

                    <button
                        type="button"
                        disabled={deleting}
                        onClick={() =>
                            onDelete(
                                notification._id
                            )
                        }
                        title="Delete notification"
                        className="
                            flex
                            h-8
                            w-8
                            items-center
                            justify-center
                            rounded-lg
                            text-slate-400
                            transition
                            duration-200
                            hover:bg-red-50
                            hover:text-red-500
                            active:scale-95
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
                            <Trash2 size={15} />
                        )}

                    </button>

                </div>

            </div>

        </article>
    );
}


// =====================================================
// LOADING
// =====================================================

function LoadingState() {
    return (
        <div className="space-y-3">

            {[1, 2, 3, 4].map(
                (item) => (
                    <div
                        key={item}
                        className="
                            flex
                            animate-pulse
                            items-start
                            gap-3
                            rounded-2xl
                            border
                            border-slate-200
                            bg-white
                            p-4
                            sm:gap-4
                            sm:p-5
                        "
                    >

                        <div
                            className="
                                h-10
                                w-10
                                shrink-0
                                rounded-xl
                                bg-slate-200
                                sm:h-11
                                sm:w-11
                            "
                        />


                        <div
                            className="
                                min-w-0
                                flex-1
                            "
                        >

                            <div
                                className="
                                    h-4
                                    w-2/5
                                    rounded
                                    bg-slate-200
                                "
                            />

                            <div
                                className="
                                    mt-3
                                    h-3
                                    w-24
                                    rounded
                                    bg-slate-100
                                "
                            />

                            <div
                                className="
                                    mt-4
                                    h-3
                                    w-full
                                    rounded
                                    bg-slate-100
                                "
                            />

                            <div
                                className="
                                    mt-2
                                    h-3
                                    w-3/4
                                    rounded
                                    bg-slate-100
                                "
                            />

                        </div>

                    </div>
                )
            )}

        </div>
    );
}


// =====================================================
// EMPTY STATE
// =====================================================

function EmptyState() {
    return (
        <div
            className="
                relative
                flex
                min-h-[340px]
                flex-col
                items-center
                justify-center
                overflow-hidden
                rounded-3xl
                border
                border-dashed
                border-slate-300
                bg-white
                px-6
                text-center
                sm:min-h-[400px]
            "
        >

            {/* Decorative */}

            <div
                className="
                    pointer-events-none
                    absolute
                    -right-20
                    -top-20
                    h-48
                    w-48
                    rounded-full
                    bg-blue-50
                    blur-3xl
                "
            />

            <div
                className="
                    pointer-events-none
                    absolute
                    -bottom-20
                    -left-20
                    h-48
                    w-48
                    rounded-full
                    bg-indigo-50
                    blur-3xl
                "
            />


            <div
                className="
                    relative
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-slate-100
                    text-slate-400
                    shadow-inner
                "
            >
                <Inbox size={28} />
            </div>


            <div className="relative">

                <div
                    className="
                        mt-5
                        flex
                        items-center
                        justify-center
                        gap-2
                    "
                >

                    <Sparkles
                        size={14}
                        className="text-blue-500"
                    />

                    <h3
                        className="
                            text-base
                            font-bold
                            text-slate-800
                        "
                    >
                        You're all caught up
                    </h3>

                </div>


                <p
                    className="
                        mx-auto
                        mt-2
                        max-w-sm
                        text-xs
                        leading-5
                        text-slate-400
                        sm:text-sm
                        sm:leading-6
                    "
                >
                    No new notifications right now.
                    Important company updates and
                    activities will appear here.
                </p>

            </div>

        </div>
    );
}