"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Menu,
  X,
  Search,
  Bell,
  ChevronsLeft,
  ShieldCheck,
  User,
  Settings,
  LogOut,
} from "lucide-react";

import SidebarSection from "./SidebarSection";
import { menus } from "./menuConfig";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  useRouter,
} from "next/navigation";

import {
  logout,
} from "../../redux/slices/authSlice";

import {
  clearTokens,
} from "../../services/token.service";

export default function MobileSidebar() {

  const [open, setOpen] =
    useState(false);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [imageError, setImageError] = useState(false);

  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    if (!profileOpen) return;

    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [profileOpen]);

  const dispatch =
    useDispatch();

  const router =
    useRouter();

  const user = useSelector((state) => state.auth.user);

  const notificationCount = useSelector(
    (state) => state.notification?.unreadCount || 0
  );

  const role =
    useSelector(
      state => state.auth.user?.role
    ) || "admin";

  const sections =
    menus[role] || [];

  const initial = (user?.name || "U").charAt(0).toUpperCase();

  const handleProfileClick = () => {
    setProfileOpen(false);
    if (user?.role === "candidate") {
      router.push("/candidate/profile");
    } else if (user?.role === "employee") {
      router.push("/employee/profile");
    } else {
      router.push("/candidate/profile");
    }
  };

  const handleLogout = () => {

    setProfileOpen(false);

    dispatch(logout());

    clearTokens();

    router.replace("/login");

    router.refresh();

  };

  if (searchOpen) {
    return (
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 flex h-16 items-center gap-2 bg-[#F5F7FB] px-4">
        <Search size={18} className="shrink-0 text-slate-400" />
        <input
          autoFocus
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search employees, candidates, jobs..."
          className="flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
        <button
          type="button"
          onClick={() => {
            setSearchOpen(false);
            setSearchQuery("");
          }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg hover:bg-slate-100"
        >
          <X size={20} className="text-slate-500" />
        </button>
      </div>
    );
  }

  return (
    <>

      {/* Mobile Header */}

      <div
        className="
        lg:hidden

        fixed

        top-0
        left-0
        right-0

        z-50

        h-16

        bg-[#F5F7FB]

        flex

        items-center

        justify-between

        px-4
        "
      >

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="
    flex
    h-10
    w-10
    items-center
    justify-center
    rounded-lg
    hover:bg-slate-100
    transition
  "
        >
          <Menu
            size={22}
            className="text-slate-700"
          />
        </button>

        <div className="flex items-center gap-1.5">

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100"
          >
            <Search size={19} />
          </button>

          <button
            type="button"
            className="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100"
          >
            <Bell size={19} />

            {notificationCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-semibold text-white">
                {notificationCount > 99 ? "99+" : notificationCount}
              </span>
            )}
          </button>

          <div className="relative ml-1" ref={profileRef}>

            <button
              type="button"
              onClick={() => setProfileOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={profileOpen}
              className="block rounded-full"
            >
              {user?.profileImage && !imageError ? (
                <div className="h-8 w-8 overflow-hidden rounded-full border border-slate-200">
                  <Image
                    src={user.profileImage}
                    alt="profile"
                    width={32}
                    height={32}
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#0D3B8E] to-[#2563EB] text-xs font-semibold text-white">
                  {initial}
                </div>
              )}
            </button>

            {profileOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full z-40 mt-2 w-52 overflow-hidden rounded-xl border border-[#E5EAF3] bg-white py-1.5 shadow-lg"
              >
                <div className="border-b border-[#E5EAF3] px-3.5 py-2.5">
                  <p className="text-[13px] font-semibold text-[#082F74]">
                    {user?.name || "John Doe"}
                  </p>
                  <p className="text-[11px] capitalize text-gray-500">
                    {user?.role || "Employee"}
                  </p>
                </div>

                <button
                  type="button"
                  role="menuitem"
                  onClick={handleProfileClick}
                  className="flex w-full items-center gap-2.5 px-3.5 py-2 text-[13px] font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  <User className="h-4 w-4 text-slate-400" />
                  Your Profile
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => setProfileOpen(false)}
                  className="flex w-full items-center gap-2.5 px-3.5 py-2 text-[13px] font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  <Settings className="h-4 w-4 text-slate-400" />
                  Account Settings
                </button>

                <div className="my-1.5 border-t border-[#E5EAF3]" />

                <button
                  type="button"
                  role="menuitem"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2.5 px-3.5 py-2 text-[13px] font-medium text-red-600 transition hover:bg-red-50"
                >
                  <LogOut className="h-4 w-4" />
                  Log Out
                </button>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Overlay */}

      {open && (

        <div
          onClick={() =>
            setOpen(false)
          }
          className="
          fixed

          inset-0

          z-50

          bg-black/50
          "
        />

      )}

      {/* Drawer */}

      <aside
        className={`
        lg:hidden

        fixed

        top-0
        left-0

        z-[60]

        flex

        h-screen

        w-[290px]

        flex-col

        bg-[#0B1739]

        text-white

        transition-all

        duration-300

        ${open
            ? "translate-x-0"
            : "-translate-x-full"
          }
        `}
      >

        {/* Header */}

        <div
          className="
          h-16

          shrink-0

          flex

          items-center

          justify-between

          gap-3

          px-5

          border-b

          border-white/10
          "
        >

          <div className="flex items-center gap-3">

            <div
              className="
        w-10
        h-10
        rounded-full
        overflow-hidden
        bg-white
        p-1
      "
            >
              <img
                src="/logo.png"
                alt="SV Infratech"
                className="w-full h-full object-cover"
              />
            </div>

            <div>

              <h2 className="text-sm font-bold">
                SV INFRATECH
              </h2>

              <p className="text-[9px] uppercase tracking-wider text-white/70">
                SERVICES PVT. LTD.
              </p>

            </div>

          </div>

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white/60 transition hover:bg-white/10 hover:text-white"
          >
            <X size={20} />
          </button>

        </div>

        {/* Menu */}

        <div
          className="
          flex-1

          overflow-y-auto

          p-4
          "
        >

          {

            sections.map((section, index) => (

              <SidebarSection

                key={index}

                section={section}
                onNavigate={() => setOpen(false)}
                onLogout={handleLogout}

              />

            ))

          }

        </div>

        {/* Footer */}

        <div className="shrink-0 border-t border-white/10">

          <div className="px-4 py-4">

            <div className="rounded-xl bg-white/5 p-4">

              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB]/20">
                <ShieldCheck className="h-5 w-5 text-[#3B82F6]" strokeWidth={2} />
              </div>

              <p className="text-[13px] font-semibold text-white">
                Secure. Reliable. Scalable.
              </p>

              <p className="mt-1 text-[11px] leading-relaxed text-white/50">
                Your data is protected with enterprise grade security.
              </p>

              <button
                type="button"
                className="mt-3 w-full rounded-lg bg-white/10 py-2 text-[12px] font-medium text-white transition-colors hover:bg-white/15"
              >
                View Security
              </button>

            </div>

          </div>

        </div>

        <button
          type="button"
          onClick={() => setOpen(false)}
          className="
          shrink-0

          flex

          w-full

          items-center

          gap-2

          px-5

          py-3.5

          text-xs

          font-semibold

          text-white/60

          transition

          hover:bg-white/5

          hover:text-white
          "
        >
          <ChevronsLeft size={16} />
          Collapse Menu
        </button>

      </aside>

    </>
  );

}
