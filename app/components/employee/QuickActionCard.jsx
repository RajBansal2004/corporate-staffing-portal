"use client";

import { ArrowRight } from "lucide-react";

export default function QuickActionCard({
  title,
  description,
  icon: Icon,
  onClick,
  href,
}) {
  const Content = () => (
    <div
      className="
      group
      bg-white
      border
      border-[#E5EAF3]
      rounded-2xl
      p-5
      shadow-sm
      hover:shadow-xl
      hover:-translate-y-1
      transition-all
      duration-300
      cursor-pointer
      h-full
      "
    >
      <div className="flex items-start justify-between">
        <div
          className="
          w-14
          h-14
          rounded-2xl
          bg-[#EEF4FF]
          flex
          items-center
          justify-center
          "
        >
          {Icon && (
            <Icon
              size={28}
              className="text-[#0B2A66]"
            />
          )}
        </div>

        <ArrowRight
          size={18}
          className="
          text-gray-400
          group-hover:text-[#0B2A66]
          group-hover:translate-x-1
          transition-all
          "
        />
      </div>

      <h3
        className="
        mt-5
        text-lg
        font-semibold
        text-[#0B2A66]
        "
      >
        {title}
      </h3>

      <p
        className="
        mt-2
        text-sm
        text-[#64748B]
        leading-6
        "
      >
        {description}
      </p>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block h-full">
        <Content />
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      className="block w-full text-left h-full"
    >
      <Content />
    </button>
  );
}