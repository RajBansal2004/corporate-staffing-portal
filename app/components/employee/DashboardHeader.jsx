"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  Bell,
  Search,
  ChevronDown,
  Menu,
  User,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { logout } from "../../redux/slices/authSlice";
import { clearTokens } from "../../services/token.service";
import {
  fetchUnreadNotificationCount,
} from "../../redux/slices/notificationSlice";

export default function DashboardHeader({ onToggleSidebar }) {
  const user = useSelector((state) => state.auth.user);
  const [imageError, setImageError] = useState(false);

  const dispatch = useDispatch();
  const router = useRouter();

  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef(null);

  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const mobileSearchInputRef = useRef(null);

  const notificationCount = useSelector(
    (state) => state.notification?.unreadCount || 0
  );

  useEffect(() => {

    dispatch(
      fetchUnreadNotificationCount()
    );

  }, [dispatch]);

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

  useEffect(() => {
    function handleShortcut(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleShortcut);
    return () => document.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    if (mobileSearchOpen) mobileSearchInputRef.current?.focus();
  }, [mobileSearchOpen]);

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
  const handleNotificationClick = () => {

    if (user?.role === "admin") {
      router.push("/admin/notifications");
      return;
    }

    if (user?.role === "employee") {
      router.push("/employee/notifications");
      return;
    }

    if (user?.role === "candidate") {
      router.push("/candidate/notifications");
      return;
    }

    router.push("/notifications");
  };

  const handleSearch = () => {
    const query = searchQuery.trim();

    if (!query) {
        return;
    }

    const encodedQuery =
        encodeURIComponent(query);

    if (user?.role === "admin") {
        router.push(
            `/admin/search?q=${encodedQuery}`
        );
        return;
    }

    if (user?.role === "employee") {
        router.push(
            `/employee/search?q=${encodedQuery}`
        );
        return;
    }

    if (user?.role === "candidate") {
        router.push(
            `/candidate/search?q=${encodedQuery}`
        );
        return;
    }

    router.push(
        `/search?q=${encodedQuery}`
    );
};

  const initial = (user?.name || "U")
    .charAt(0)
    .toUpperCase();

  if (mobileSearchOpen) {
    return (
      <header className="sticky top-0 z-30 flex h-[74px] items-center gap-2 bg-transparent px-4 sm:hidden">
        <Search className="h-4 w-4 shrink-0 text-slate-400" />
       <input
    ref={mobileSearchInputRef}
    type="text"
    value={searchQuery}
    onChange={(e) =>
        setSearchQuery(e.target.value)
    }
    onKeyDown={(e) => {
        if (e.key === "Enter") {
            handleSearch();
            setMobileSearchOpen(false);
        }
    }}
    placeholder="Search anything..."
    className="
        flex-1
        bg-transparent
        text-sm
        text-slate-700
        outline-none
        placeholder:text-slate-400
    "
/>
        <button
          type="button"
          onClick={() => {
            setMobileSearchOpen(false);
            setSearchQuery("");
          }}
          aria-label="Close search"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
        >
          <X className="h-5 w-5" />
        </button>
      </header>
    );
  }

  return (
    <header
      className="
      bg-transparent
      h-[74px]
      px-4
      sm:px-6
      flex
      items-center
      justify-between
      gap-4
      "
    >
      <button
        type="button"
        onClick={onToggleSidebar}
        title="Toggle sidebar"
        className="
        flex
        h-11
        w-11
        shrink-0
        items-center
        justify-center
        rounded-xl
        text-slate-500
        transition
        hover:bg-[#EEF4FF]
        hover:text-[#0D3B8E]
        "
      >
        <Menu size={20} />
      </button>

      <div className="hidden flex-1 sm:block" />

      {/* Search */}
      <div className="hidden w-72 items-center gap-2 rounded-xl border border-[#E5EAF3] bg-white px-3 py-2 text-sm text-slate-400 transition-colors focus-within:border-[#2563EB] lg:w-80 sm:flex">

        <Search className="h-4 w-4 shrink-0" />

      <input
    ref={searchInputRef}
    type="text"
    value={searchQuery}
    onChange={(e) =>
        setSearchQuery(e.target.value)
    }
    onKeyDown={(e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    }}
    placeholder="Search anything..."
    className="
        flex-1
        truncate
        bg-transparent
        text-slate-700
        outline-none
        placeholder:text-slate-400
    "
/>

        {searchQuery ? (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            aria-label="Clear search"
            className="shrink-0 text-slate-400 hover:text-slate-600"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : (
          <kbd className="hidden shrink-0 rounded-md border border-[#E5EAF3] bg-gray-50 px-1.5 py-0.5 text-[11px] font-medium text-slate-400 md:inline-block">
            ⌘K
          </kbd>
        )}

      </div>

      <div className="flex flex-1 items-center justify-end gap-3 sm:flex-none sm:gap-5">

        <button
          type="button"
          onClick={() => setMobileSearchOpen(true)}
          aria-label="Open search"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 sm:hidden"
        >
          <Search size={18} />
        </button>

        <button
          type="button"
          onClick={handleNotificationClick}
          aria-label="Notifications"
          title="Notifications"
          className="
        relative
        flex
        h-10
        w-10
        items-center
        justify-center
        rounded-xl
        transition
        hover:bg-[#EEF4FF]
    "
        >

          <Bell
            size={22}
            className="
            text-[#082F74]
            transition
            hover:text-[#0D3B8E]
        "
          />

          {notificationCount > 0 && (
            <span
              className="
                absolute
                -right-0.5
                -top-0.5
                flex
                h-5
                min-w-[20px]
                items-center
                justify-center
                rounded-full
                bg-red-500
                px-1
                text-[10px]
                font-semibold
                leading-none
                text-white
                ring-2
                ring-white
            "
            >
              {notificationCount > 99
                ? "99+"
                : notificationCount}
            </span>
          )}

        </button>

        <div className="relative" ref={profileRef}>

          <button
            type="button"
            onClick={() => setProfileOpen((v) => !v)}
            aria-haspopup="menu"
            aria-expanded={profileOpen}
            className="flex items-center gap-3 rounded-xl p-1.5 transition hover:bg-slate-50"
          >

            <div className="relative">

              {user?.profileImage && !imageError ? (

                <div className="h-11 w-11 overflow-hidden rounded-full border-2 border-[#E5EAF3]">

                  <Image
                    src={user.profileImage}
                    alt="profile"
                    width={48}
                    height={48}
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />

                </div>

              ) : (

                <div
                  className="
                flex
                h-11
                w-11
                items-center
                justify-center
                overflow-hidden
                rounded-full
                border-2
                border-[#E5EAF3]
                bg-gradient-to-br
                from-[#1B2A5C]
                to-[#0B1739]
                text-lg
                font-bold
                text-white
                select-none
            "
                >
                  {initial}
                </div>

              )}

              <span
                className="
            absolute
            bottom-0
            right-0
            h-3
            w-3
            rounded-full
            border-2
            border-white
            bg-green-500
        "
              />

            </div>

            <div className="hidden text-left lg:block">

              <h4 className="font-semibold text-[#082F74] text-sm">
                {user?.name || "John Doe"}
              </h4>

              <p className="text-xs text-gray-500 capitalize">
                {user?.role || "Employee"}
              </p>

            </div>

            <ChevronDown
              size={18}
              className={`hidden text-gray-500 transition-transform lg:block ${profileOpen ? "rotate-180" : ""
                }`}
            />

          </button>

          {profileOpen && (
            <div
              role="menu"
              className="absolute right-0 top-full z-40 mt-2 w-52 overflow-hidden rounded-xl border border-[#E5EAF3] bg-white py-1.5 shadow-lg"
            >
              <div className="border-b border-[#E5EAF3] px-3.5 py-2.5 lg:hidden">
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
    </header>
  );
}
