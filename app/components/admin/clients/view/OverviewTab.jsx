"use client";

import {
  Building2,
  Mail,
  Phone,
  Globe,
  MapPin,
  Landmark,
  CreditCard,
  BadgeCheck,
} from "lucide-react";

import StatusBadge from "../../common/StatusBadge";

export default function OverviewTab({

  client,

}) {

  if (!client) return null;

  const Item = ({

    icon: Icon,

    label,

    value,

  }) => (

    <div
      className="
      flex
      items-start
      gap-3
      rounded-xl
      border
      border-slate-200
      bg-white
      p-4
      "
    >

      <div
        className="
        flex
        h-10
        w-10
        items-center
        justify-center
        rounded-lg
        bg-blue-50
        "
      >

        <Icon
          size={20}
          className="text-[#0D3B8E]"
        />

      </div>

      <div>

        <p
          className="
          text-xs
          uppercase
          tracking-wide
          text-slate-500
          "
        >

          {label}

        </p>

        <p
          className="
          mt-1
          break-words
          text-sm
          font-semibold
          text-slate-800
          "
        >

          {value || "-"}

        </p>

      </div>

    </div>

  );

  return (

    <div className="space-y-6">

      {/* ========================= */}

      {/* Company */}

      {/* ========================= */}

      <div
        className="
        rounded-2xl
        border
        border-slate-300
        bg-white
        p-6
        shadow-sm
        "
      >

        <h2
          className="
          mb-6
          text-lg
          font-bold
          text-slate-800
          "
        >

          Company Information

        </h2>

        <div
          className="
          grid
          gap-4

          md:grid-cols-2

          xl:grid-cols-3
          "
        >

          <Item

            icon={Building2}

            label="Company"

            value={client.companyName}

          />

          <Item

            icon={BadgeCheck}

            label="Company Type"

            value={client.companyType}

          />

          <Item

            icon={Landmark}

            label="Industry"

            value={client.industry}

          />

          <Item

            icon={Mail}

            label="Email"

            value={client.email}

          />

          <Item

            icon={Phone}

            label="Phone"

            value={client.phone}

          />

          <Item

            icon={Globe}

            label="Website"

            value={client.website}

          />

        </div>

      </div>

      {/* ========================= */}

      {/* Billing */}

      {/* ========================= */}

      <div
        className="
        rounded-2xl
        border
        border-slate-300
        bg-white
        p-6
        shadow-sm
        "
      >

        <h2
          className="
          mb-6
          text-lg
          font-bold
          text-slate-800
          "
        >

          Billing Information

        </h2>

        <div
          className="
          grid
          gap-4

          md:grid-cols-2
          "
        >

          <Item

            icon={CreditCard}

            label="GST Number"

            value={client.gstNumber}

          />

          <Item

            icon={CreditCard}

            label="PAN Number"

            value={client.panNumber}

          />

        </div>

      </div>

      {/* ========================= */}

      {/* Address */}

      {/* ========================= */}

      <div
        className="
        rounded-2xl
        border
        border-slate-300
        bg-white
        p-6
        shadow-sm
        "
      >

        <h2
          className="
          mb-6
          text-lg
          font-bold
          text-slate-800
          "
        >

          Address Information

        </h2>

        <div
          className="
          grid
          gap-4

          md:grid-cols-2

          xl:grid-cols-3
          "
        >

          <Item

            icon={MapPin}

            label="Address"

            value={client.address}

          />

          <Item

            icon={MapPin}

            label="City"

            value={client.city}

          />

          <Item

            icon={MapPin}

            label="State"

            value={client.state}

          />

          <Item

            icon={MapPin}

            label="Country"

            value={client.country}

          />

          <Item

            icon={MapPin}

            label="Pincode"

            value={client.pincode}

          />

          <div
            className="
            rounded-xl
            border
            border-slate-200
            bg-white
            p-4
            "
          >

            <p
              className="
              text-xs
              uppercase
              tracking-wide
              text-slate-500
              "
            >

              Status

            </p>

            <div className="mt-2">

              <StatusBadge

                status={client.status}

              />

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}