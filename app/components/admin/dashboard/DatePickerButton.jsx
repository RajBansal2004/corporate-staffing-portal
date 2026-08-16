"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

function buildMonthGrid(year, month) {
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells = [];
    for (let i = 0; i < firstWeekday; i++) cells.push(null);
    for (let day = 1; day <= daysInMonth; day++) cells.push(day);
    return cells;
}

function isSameDay(a, b) {
    return (
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    );
}

export default function DatePickerButton({ value, onChange }) {
    const [open, setOpen] = useState(false);
    const [viewDate, setViewDate] = useState(new Date(value));
    const containerRef = useRef(null);

    useEffect(() => {
        if (!open) return;

        function handleClickOutside(e) {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [open]);

    useEffect(() => {
        if (open) setViewDate(new Date(value));
    }, [open, value]);

    const label = value.toLocaleDateString("en-GB", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
    });

    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const cells = buildMonthGrid(year, month);
    const today = new Date();

    const goToPrevMonth = () => setViewDate(new Date(year, month - 1, 1));
    const goToNextMonth = () => setViewDate(new Date(year, month + 1, 1));

    const selectDay = (day) => {
        onChange(new Date(year, month, day));
        setOpen(false);
    };

    const selectToday = () => {
        onChange(today);
        setOpen(false);
    };

    return (
        <div className="relative" ref={containerRef}>
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-haspopup="dialog"
                aria-expanded={open}
                className="
                    inline-flex
                    w-fit
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-slate-200
                    bg-white
                    px-4
                    py-2
                    text-sm
                    font-medium
                    text-slate-600
                    shadow-sm
                    transition
                    hover:border-[#0D3B8E]/30
                    hover:bg-[#EEF4FF]
                "
            >
                <CalendarDays size={16} className="text-[#0D3B8E]" />
                {label}
                <ChevronDown
                    size={14}
                    className={`text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
                />
            </button>

            {open && (
                <div
                    role="dialog"
                    className="absolute right-0 top-full z-40 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-3 shadow-lg"
                >
                    <div className="mb-2 flex items-center justify-between">
                        <button
                            type="button"
                            onClick={goToPrevMonth}
                            aria-label="Previous month"
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                        >
                            <ChevronLeft size={16} />
                        </button>

                        <p className="text-sm font-semibold text-slate-700">
                            {viewDate.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
                        </p>

                        <button
                            type="button"
                            onClick={goToNextMonth}
                            aria-label="Next month"
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>

                    <div className="grid grid-cols-7 gap-y-1 text-center">
                        {WEEKDAYS.map((wd, i) => (
                            <span key={i} className="text-[11px] font-medium text-slate-400">
                                {wd}
                            </span>
                        ))}

                        {cells.map((day, i) => {
                            if (day === null) return <span key={i} />;

                            const cellDate = new Date(year, month, day);
                            const selected = isSameDay(cellDate, value);
                            const isToday = isSameDay(cellDate, today);

                            return (
                                <button
                                    key={i}
                                    type="button"
                                    onClick={() => selectDay(day)}
                                    className={`
                                        mx-auto flex h-8 w-8 items-center justify-center rounded-full text-[13px] transition
                                        ${selected
                                            ? "bg-[#0D3B8E] font-semibold text-white"
                                            : isToday
                                                ? "font-semibold text-[#0D3B8E] hover:bg-[#EEF4FF]"
                                                : "text-slate-600 hover:bg-slate-100"
                                        }
                                    `}
                                >
                                    {day}
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-3 border-t border-slate-100 pt-2">
                        <button
                            type="button"
                            onClick={selectToday}
                            className="text-xs font-semibold text-[#0D3B8E] hover:underline"
                        >
                            Jump to today
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
