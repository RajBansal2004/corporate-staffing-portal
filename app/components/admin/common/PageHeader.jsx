"use client";

import Link from "next/link";
import {
  ChevronRight,
  Home,
  Plus,
} from "lucide-react";

export default function PageHeader({
  title,
  description,
  breadcrumb = [],
  buttonText,
  buttonLink,
  showButton = true,
  buttonIcon = <Plus size={18} />,
}) {
  return (
    <div
      className="
      flex
      flex-col
      lg:flex-row
      lg:items-center
      lg:justify-between
      gap-6
      "
    >
      {/* Left */}

      <div>

        <h1
          className="
          text-[28px]
          md:text-[32px]
          font-extrabold
          text-slate-900
          tracking-tight
          "
        >
          {title}
        </h1>

        {description && (
          <p className="mt-1.5 text-sm text-slate-500">
            {description}
          </p>
        )}

        <div
          className="
          flex
          items-center
          flex-wrap
          gap-2
          mt-2.5
          text-sm
          "
        >
          <Home
            size={14}
            className="text-slate-400"
          />

          {breadcrumb.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2"
            >
              {index !== 0 && (
                <ChevronRight
                  size={14}
                  className="text-slate-300"
                />
              )}

              {item.href ? (
                <Link
                  href={item.href}
                  className="
                  text-slate-500
                  hover:text-[#0D3B8E]
                  transition
                  "
                >
                  {item.label}
                </Link>
              ) : (
                <span className="font-semibold text-[#0D3B8E]">
                  {item.label}
                </span>
              )}
            </div>
          ))}
        </div>

      </div>

      {/* Right */}

      {showButton && buttonLink &&  (
        <Link
          href={buttonLink}
          className="
          inline-flex
          items-center
          justify-center
          gap-2

          h-12
          px-6

          rounded-xl

          bg-[#0D3B8E]

          hover:bg-[#082F74]

          text-white
          font-semibold
          text-sm

          shadow-[0_10px_25px_rgba(13,59,142,.20)]

          transition-all

          hover:-translate-y-0.5
          "
        >
          {buttonIcon}

          {buttonText}
        </Link>
      )}
    </div>
  );
}
