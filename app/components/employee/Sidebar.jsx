"use client";

import Link from "next/link";
import Image from "next/image";

import {
  usePathname,
  useRouter,
} from "next/navigation";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import { menus } from "../layout/menuConfig";

import { logout } from "../../redux/slices/authSlice";

import { clearTokens } from "../../services/token.service";
export default function Sidebar() {
  const role = useSelector(

    (state) => state.auth.user?.role

  );

  const menuItems = menus[role] || [];
  const pathname = usePathname();
  const router = useRouter();

  const dispatch = useDispatch();
  const handleLogout = () => {

    dispatch(logout());

    clearTokens();

    router.replace("/login");

    router.refresh();

  };

  return (
    <aside
      className="
      hidden lg:flex
      fixed
      left-0
      top-0
      h-screen
      w-[230px]
      flex-col
      bg-[#0D3B8E]
      text-white
      z-40
      "
    >
      {/* Logo */}
      <div className="h-[74px] border-b border-white/10 px-5 flex items-center gap-3">

        <div
          className="
    h-11
    w-11
    overflow-hidden
    rounded-full
    border-2
    border-white/20
    bg-white
    shrink-0
    "
        >
          <Image
            src="/about-image.jpg"
            alt="Company Logo"
            width={44}
            height={44}
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <h3 className="text-sm font-bold text-white">
            COMPANY LOGO
          </h3>

          <p className="text-[10px] text-white/70">
            Employee Portal
          </p>
        </div>

      </div>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto p-4">
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            if (item.action === "logout") {

              return (

                <button
                  key={item.title}
                  onClick={handleLogout}
                  className="
      w-full
      relative
      flex
      items-center
      gap-3
      px-4
      py-3
      rounded-xl
      text-left
      transition-all
      duration-300
      hover:bg-red-500/20
      hover:text-red-200
      "
                >

                  <Icon size={18} />

                  <span className="text-sm font-medium">
                    {item.title}
                  </span>

                </button>

              );

            }
            const active = pathname === item.href;

            return (
              <Link
                key={item.title}
                href={item.href}
                className={`
                relative
                flex
                items-center
                gap-3
                px-4
                py-3
                rounded-xl
                transition-all
                duration-300

                ${active
                    ? `
                    bg-white/15
                    backdrop-blur-xl
                    border
                    border-white/10
                    shadow-lg
                  `
                    : `
                    hover:bg-white/10
                  `
                  }
              `}
              >
                {active && (
                  <span
                    className="
                    absolute
                    left-0
                    top-2
                    bottom-2
                    w-1
                    rounded-r-full
                    bg-white
                    "
                  />
                )}

                <Icon
                  size={18}
                  className={
                    active
                      ? "text-white"
                      : "text-white/90"
                  }
                />

                <span
                  className={`
                  text-sm
                  font-medium

                  ${active
                      ? "text-white"
                      : "text-white/90"
                    }
                `}
                >
                  {item.title}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}