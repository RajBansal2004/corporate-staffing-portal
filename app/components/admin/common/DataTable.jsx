"use client";

export default function DataTable({
  columns = [],
  children,
  emptyMessage = "No records found.",
}) {
  return (
    <div
      className="
      bg-white
      rounded-2xl
      border
      border-[#E8EEF7]
      shadow-sm
      overflow-hidden
      "
    >
      <div className="overflow-x-auto">

        <table className="w-full min-w-[1100px]">

          {/* Header */}

          <thead className="bg-[#F8FAFC]">

            <tr className="border-b border-[#E8EEF7]">

              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`
                  px-6
                  py-4

                  text-[12px]
                  uppercase
                  tracking-wider
                  font-semibold

                  text-[#667085]

                  ${
                    column.align === "center"
                      ? "text-center"
                      : "text-left"
                  }
                  `}
                >
                  {column.label}
                </th>
              ))}

            </tr>

          </thead>

          {/* Body */}

          <tbody>

            {children}

          </tbody>

        </table>

      </div>

      {children?.length === 0 && (

        <div className="py-14 text-center text-slate-500">

          {emptyMessage}

        </div>

      )}

    </div>
  );
}