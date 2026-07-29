"use client";

import Image from "next/image";
import Link from "next/link";

import {
  Mail,
  Phone,
  Globe,
  MapPin,
  Building2,
  BadgeCheck,
  Pencil,
} from "lucide-react";

export default function ClientHeader({ client }) {

  if (!client) return null;

  return (

    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

      {/* Top */}

      <div className="bg-gradient-to-r from-[#0D3B8E] via-[#1757c2] to-[#0D3B8E] px-8 py-8 text-white">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div className="flex items-center gap-6">

            <div className="h-28 w-28 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl">

              <Image
                src={
                  client?.companyLogo?.url ||
                  "/company-placeholder.png"
                }
                alt={
                  client?.companyName ||
                  "Company Logo"
                }
                width={120}
                height={120}
                unoptimized
                className="h-full w-full object-cover"
              />

            </div>

            <div>

              <div className="flex flex-wrap items-center gap-3">

                <h1 className="text-3xl font-bold">

                  {client.companyName}

                </h1>

                <span
                  className={`
                  rounded-full
                  px-4
                  py-1
                  text-xs
                  font-semibold

                  ${
                    client.status === "Active"
                      ? "bg-green-500 text-white"
                      : client.status === "Inactive"
                      ? "bg-yellow-400 text-black"
                      : "bg-red-500 text-white"
                  }
                  `}
                >

                  {client.status}

                </span>

              </div>

              <div className="mt-2 flex flex-wrap items-center gap-5 text-sm text-white/90">

                <div className="flex items-center gap-2">

                  <Building2 size={16} />

                  {client.clientCode}

                </div>

                <div className="flex items-center gap-2">

                  <BadgeCheck size={16} />

                  {client.companyType}

                </div>

              </div>

            </div>

          </div>

          <Link
            href={`/admin/clients/${client._id}/edit`}
            className="
            inline-flex
            items-center
            gap-2
            rounded-xl
            bg-white
            px-6
            py-3
            font-semibold
            text-[#0D3B8E]
            transition
            hover:scale-105
            hover:shadow-lg
            "
          >

            <Pencil size={18} />   Edit Client
          </Link>

        </div>

      </div>

      {/* Bottom */}

      <div className="grid gap-5 p-7 md:grid-cols-2 xl:grid-cols-4">

        <InfoCard
          icon={<Mail size={20} />}
          title="Email"
          value={client.email}
        />

        <InfoCard
          icon={<Phone size={20} />}
          title="Phone"
          value={client.phone}
        />

        <InfoCard
          icon={<Globe size={20} />}
          title="Website"
          value={client.website || "-"}
        />

        <InfoCard
          icon={<MapPin size={20} />}
          title="Location"
          value={`${client.city}, ${client.state}`}
        />

      </div>

    </div>

  );

}

function InfoCard({

  icon,

  title,

  value,

}) {

  return (

    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#0D3B8E]/10 text-[#0D3B8E]">

        {icon}

      </div>

      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">

        {title}

      </p>

      <p className="mt-1 break-all text-sm font-semibold text-slate-800">

        {value}

      </p>

    </div>

  );

}