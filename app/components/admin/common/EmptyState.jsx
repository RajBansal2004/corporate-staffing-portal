"use client";

import Link from "next/link";
import {
  Inbox,
  Plus,
  Search,
} from "lucide-react";

export default function EmptyState({

  title = "No Data Found",

  description = "There is nothing to display here yet.",

  buttonText,

  buttonLink,

  icon,

}) {

  const Icon = icon || Inbox;

  return (

    <div
      className="
      rounded-2xl
      border
      border-dashed
      border-slate-300
      bg-white
      px-8
      py-16
      shadow-sm
      "
    >

      <div
        className="
        mx-auto
        flex
        max-w-lg
        flex-col
        items-center
        text-center
        "
      >

        {/* Icon */}

        <div
          className="
          mb-6
          flex
          h-20
          w-20
          items-center
          justify-center
          rounded-full
          bg-slate-100
          "
        >

          <Icon
            size={38}
            className="text-slate-500"
          />

        </div>

        {/* Title */}

        <h2
          className="
          text-2xl
          font-bold
          text-slate-800
          "
        >

          {title}

        </h2>

        {/* Description */}

        <p
          className="
          mt-3
          max-w-md
          text-sm
          leading-6
          text-slate-500
          "
        >

          {description}

        </p>

        {/* Action */}

        {buttonText && buttonLink && (

          <Link
            href={buttonLink}
            className="
            mt-8
            inline-flex
            items-center
            gap-2
            rounded-xl
            bg-[#0D3B8E]
            px-6
            py-3
            font-semibold
            text-white
            transition
            hover:bg-[#1147a8]
            "
          >

            <Plus size={18} />

            {buttonText}

          </Link>

        )}

      </div>

    </div>

  );

}