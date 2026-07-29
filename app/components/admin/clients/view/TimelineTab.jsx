"use client";

import {
  CalendarDays,
  Clock3,
  User,
  Building2,
  FileText,
  MapPin,
  BriefcaseBusiness,
  BadgeCheck,
} from "lucide-react";

import EmptyState from "../../common/EmptyState";

const icons = {
  client_created: Building2,
  contact_added: User,
  agreement_created: FileText,
  agreement_renewed: BadgeCheck,
  site_created: MapPin,
  deployment_created: BriefcaseBusiness,
  deployment_transferred: BriefcaseBusiness,
  deployment_relieved: BriefcaseBusiness,
};

const colors = {
  client_created: "bg-blue-500",
  contact_added: "bg-green-500",
  agreement_created: "bg-violet-500",
  agreement_renewed: "bg-emerald-500",
  site_created: "bg-orange-500",
  deployment_created: "bg-cyan-500",
  deployment_transferred: "bg-amber-500",
  deployment_relieved: "bg-red-500",
};

export default function TimelineTab({

  timeline = [],

}) {

  if (!timeline.length) {

    return (

      <EmptyState

        title="No Activity"

        description="No activity available for this client."

      />

    );

  }

  return (

    <div className="rounded-2xl bg-white border shadow-sm">

      <div className="border-b p-6">

        <h2 className="text-2xl font-bold">

          Client Timeline

        </h2>

        <p className="mt-1 text-sm text-slate-500">

          Complete activity history of this client.

        </p>

      </div>

      <div className="relative p-8">

        {/* Line */}

        <div

          className="
          absolute

          left-[34px]

          top-0

          bottom-0

          w-[2px]

          bg-slate-200
          "

        />

        <div className="space-y-10">

          {

            timeline.map((item) => {

              const Icon =

                icons[item.type] ||

                CalendarDays;

              return (

                <div

                  key={item._id}

                  className="relative flex gap-6"

                >

                  {/* Circle */}

                  <div

                    className={`
                    relative

                    z-10

                    flex

                    h-10

                    w-10

                    items-center

                    justify-center

                    rounded-full

                    text-white

                    ${

                      colors[item.type] ||

                      "bg-slate-500"

                    }
                    `}

                  >

                    <Icon size={18} />

                  </div>

                  {/* Content */}

                  <div className="flex-1 rounded-xl border bg-slate-50 p-5">

                    <div className="flex items-center justify-between gap-5">

                      <h3 className="font-semibold">

                        {item.title}

                      </h3>

                      <span

                        className="
                        text-xs

                        text-slate-500
                        "

                      >

                        {

                          new Date(

                            item.createdAt

                          ).toLocaleDateString()

                        }

                      </span>

                    </div>

                    <p

                      className="
                      mt-2

                      text-sm

                      text-slate-600
                      "

                    >

                      {

                        item.description ||

                        "-"

                      }

                    </p>

                    <div

                      className="
                      mt-4

                      flex

                      items-center

                      gap-5

                      text-xs

                      text-slate-500
                      "

                    >

                      <div className="flex items-center gap-2">

                        <User size={14} />

                        {item.createdBy?.name ||

                          "System"}

                      </div>

                      <div className="flex items-center gap-2">

                        <Clock3 size={14} />

                        {

                          new Date(

                            item.createdAt

                          ).toLocaleTimeString()

                        }

                      </div>

                    </div>

                  </div>

                </div>

              );

            })

          }

        </div>

      </div>

    </div>

  );

}