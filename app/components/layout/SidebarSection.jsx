"use client";

import SidebarItem from "./SidebarItem";

export default function SidebarSection({
  section,
  onLogout,
  onNavigate,
  collapsed = false,
}) {
  return (
    <div className="mb-2">
      {/* Menu */}

      <div className="space-y-1">

        {section.items.map((item) => (

          item.action === "logout"

            ? (

              <button
                key={item.title}
                onClick={onLogout}
                title={collapsed ? item.title : undefined}
                className={`
                w-full

                flex
                items-center
                gap-3

                rounded-xl

                px-4
                py-3

                text-red-200

                hover:bg-red-500/15
                hover:text-red-100

                transition

                ${collapsed ? "justify-center px-0" : ""}
                `}
              >

                <item.icon size={18} />

                {!collapsed && (
                  <span className="text-sm">

                    {item.title}

                  </span>
                )}

              </button>

            )

            : (

              <SidebarItem
                key={item.title}
                item={item}
                onNavigate={onNavigate}
                collapsed={collapsed}
              />

            )

        ))}

      </div>

    </div>
  );
}