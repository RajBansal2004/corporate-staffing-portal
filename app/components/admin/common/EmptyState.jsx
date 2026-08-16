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
      rounded-3xl
      border
      border-dashed
      border-slate-300
      bg-white
      px-8
      py-16
      shadow-[0_2px_16px_rgba(15,23,42,0.04)]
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
          bg-gradient-to-br
          from-[#EEF4FF]
          to-[#DCE8FF]
          "
        >

          <Icon
            size={34}
            strokeWidth={1.75}
            className="text-[#0D3B8E]"
          />

        </div>

        {/* Title */}

        <h2
          className="
          text-xl
          font-bold
          tracking-tight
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
            hover:bg-[#082F74]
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