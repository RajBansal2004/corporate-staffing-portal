"use client";

export default function LoaderTable({

  rows = 8,

  columns = 7,

}) {

  return (

    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      <table className="w-full">

        {/* Header */}

        <thead>

          <tr className="border-b bg-slate-50">

            {Array.from({

              length: columns,

            }).map((_, index) => (

              <th

                key={index}

                className="px-6 py-4"

              >

                <div

                  className="
                  h-4
                  w-24
                  animate-pulse
                  rounded-md
                  bg-slate-200
                  "

                />

              </th>

            ))}

          </tr>

        </thead>

        {/* Body */}

        <tbody>

          {Array.from({

            length: rows,

          }).map((_, row) => (

            <tr

              key={row}

              className="border-b last:border-0"

            >

              {Array.from({

                length: columns,

              }).map((__, col) => (

                <td

                  key={col}

                  className="px-6 py-5"

                >

                  <div

                    className={`
                    animate-pulse
                    rounded-md
                    bg-slate-200

                    ${
                      col === 0
                        ? "h-4 w-20"
                        : col === 1
                        ? "h-10 w-10 rounded-full"
                        : col === columns - 1
                        ? "h-9 w-24 rounded-xl"
                        : "h-4 w-full"
                    }
                    `}

                  />

                </td>

              ))}

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}