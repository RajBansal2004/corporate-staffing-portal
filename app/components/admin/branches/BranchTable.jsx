"use client";

import BranchRow from "./BranchRow";

export default function BranchTable({

  branches = [],

  onView,

  onEdit,

  onDelete,

}) {

  return (

    <div
      className="
      bg-white
      rounded-2xl
      shadow
      overflow-hidden
      "
    >

      <div className="overflow-x-auto">

        <table className="min-w-full">

          <thead
            className="

    border
      border-[#E8EEF7]
    bg-slate-50
  "
          >
            <tr>
              <th
                className="
        px-6
        py-4
        text-left
        text-sm
        font-semibold
        text-slate-700
      "
              >
                Branch
              </th>

              <th
                className="
        px-6
        py-4
        text-left
        text-sm
        font-semibold
        text-slate-700
      "
              >
                Type
              </th>

              <th
                className="
        px-6
        py-4
        text-left
        text-sm
        font-semibold
        text-slate-700
      "
              >
                Contact
              </th>

              <th
                className="
        px-6
        py-4
        text-left
        text-sm
        font-semibold
        text-slate-700
      "
              >
                City
              </th>

              <th
                className="
        px-6
        py-4
        text-left
        text-sm
        font-semibold
        text-slate-700
      "
              >
                Status
              </th>

              <th
                className="
        px-6
        py-4
        text-center
        text-sm
        font-semibold
        text-slate-700
      "
              >
                Actions
              </th>
            </tr>
          </thead>

          <tbody>

            {

              branches.length ?

                (

                  branches.map((branch) => (

                    <BranchRow

                      key={branch._id}

                      branch={branch}

                      onView={onView}

                      onEdit={onEdit}

                      onDelete={onDelete}

                    />

                  ))

                )

                :

                (

                  <tr>

                    <td

                      colSpan={7}

                      className="
                    py-12
                    text-center
                    text-gray-500
                    "

                    >

                      No Branch Found

                    </td>

                  </tr>

                )

            }

          </tbody>

        </table>

      </div>

    </div>

  );

}
