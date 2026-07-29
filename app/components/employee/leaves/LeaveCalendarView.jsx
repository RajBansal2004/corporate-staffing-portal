"use client";

import { useMemo, useState } from "react";

import moment from "moment";

import {
    Calendar,
    momentLocalizer,
} from "react-big-calendar";

import "react-big-calendar/lib/css/react-big-calendar.css";
import "../leaves/calendar/calendar.css";
import LeaveDetailsDrawer from "./LeaveDetailsDrawer";

const localizer = momentLocalizer(moment);

const STATUS_COLORS = {
    Approved: "#16a34a",
    Pending: "#f59e0b",
    Rejected: "#dc2626",
    Cancelled: "#64748b",
};

export default function LeaveCalendarView({

    leaves = [],

}) {

    const [selectedLeave, setSelectedLeave] = useState(null);

    const events = useMemo(() => {

        return leaves.map((leave) => ({

            id: leave._id,

            title: `${leave.leaveType} (${leave.totalDays} Day${leave.totalDays > 1 ? "s" : ""})`,

            start: new Date(leave.fromDate),

            end: moment(leave.toDate).add(1, "day").toDate(),

            resource: leave,

        }));

    }, [leaves]);

    const eventStyleGetter = (event) => {

        const color =
            STATUS_COLORS[event.resource.status] || "#2563eb";

        return {

            style: {

                backgroundColor: color,

                borderRadius: "10px",

                border: "none",

                color: "#fff",

                padding: "2px 8px",

                fontWeight: 600,

                fontSize: "13px",

            },

        };

    };

    return (

        <>

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                <div className="border-b p-6">

                    <h2 className="text-2xl font-bold">

                        Leave Calendar

                    </h2>

                    <p className="mt-2 text-slate-500">

                        View all your leave requests in calendar format.

                    </p>

                </div>

                <div className="p-5">

                    <div className="h-[750px] rounded-2xl">

                        <Calendar

                            localizer={localizer}

                            events={events}

                            startAccessor="start"

                            endAccessor="end"

                            popup

                            selectable

                            views={["month", "week", "day", "agenda"]}

                            defaultView="month"

                            eventPropGetter={eventStyleGetter}

                            onSelectEvent={(event) =>

                                setSelectedLeave(event.resource)

                            }

                            messages={{

                                next: "Next",

                                previous: "Previous",

                                today: "Today",

                                month: "Month",

                                week: "Week",

                                day: "Day",

                                agenda: "Agenda",

                            }}

                        />

                    </div>

                </div>

            </div>

            <LeaveDetailsDrawer

                open={!!selectedLeave}

                leave={selectedLeave}

                onClose={() => setSelectedLeave(null)}

            />

        </>

    );

}