"use client";

export default function StatCard({
  title,
  value,
  icon: Icon,
  color = "#0B2A66",
  bg = "#EEF4FF",
}) {
  return (
    <div
      className="
      bg-white
      border
      border-[#E5EAF3]
      rounded-2xl
      p-5
      shadow-sm
      hover:shadow-lg
      transition-all
      duration-300
      "
    >
      <div className="flex items-center justify-between">
        {/* Content */}
        <div>
          <p className="text-sm text-gray-500">
            {title}
          </p>

          <h3
            className="
            text-3xl
            font-bold
            mt-2
            text-[#0B2A66]
            "
          >
            {value}
          </h3>
        </div>

        {/* Icon */}
        <div
          className="
          h-14
          w-14
          rounded-2xl
          flex
          items-center
          justify-center
          "
          style={{ backgroundColor: bg }}
        >
          <Icon
            size={28}
            style={{ color }}
          />
        </div>
      </div>
    </div>
  );
}