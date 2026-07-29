"use client";

import { Clock, CheckCircle, LogOut } from "lucide-react";

export default function TodayAttendanceCard({
  attendance,
  submitting,
  onCheckIn,
  onCheckOut,
}) {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-xl font-semibold">
            Today's Attendance
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Mark your daily attendance
          </p>

        </div>

        <Clock className="text-[#0D3B8E]" size={34} />

      </div>

      <div className="grid grid-cols-2 gap-5 mt-6">

        <div>

          <p className="text-gray-500 text-sm">
            Status
          </p>

          <h3 className="font-semibold mt-1">
            {attendance?.status || "Not Marked"}
          </h3>

        </div>

        <div>

          <p className="text-gray-500 text-sm">
            Working Hours
          </p>

          <h3 className="font-semibold mt-1">
            {attendance?.totalHours || 0} hrs
          </h3>

        </div>

        <div>

          <p className="text-gray-500 text-sm">
            Check In
          </p>

          <h3 className="font-semibold mt-1">

            {attendance?.checkIn
              ? new Date(
                  attendance.checkIn
                ).toLocaleTimeString()
              : "--"}

          </h3>

        </div>

        <div>

          <p className="text-gray-500 text-sm">
            Check Out
          </p>

          <h3 className="font-semibold mt-1">

            {attendance?.checkOut
              ? new Date(
                  attendance.checkOut
                ).toLocaleTimeString()
              : "--"}

          </h3>

        </div>

      </div>

      <div className="mt-8">

        {!attendance && (

          <button
            disabled={submitting}
            onClick={onCheckIn}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg flex items-center gap-2"
          >

            <CheckCircle size={18} />

            Check In

          </button>

        )}

        {attendance &&
          !attendance.checkOut && (

            <button
              disabled={submitting}
              onClick={onCheckOut}
              className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded-lg flex items-center gap-2"
            >

              <LogOut size={18} />

              Check Out

            </button>

          )}

        {attendance?.checkOut && (

          <div className="text-green-600 font-semibold">

            Attendance Completed

          </div>

        )}

      </div>

    </div>
  );
}