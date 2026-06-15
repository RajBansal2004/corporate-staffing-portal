"use client";

import Sidebar from "../../components/employee/Sidebar";
import MobileSidebar from "../../components/employee/MobileSidebar";
import DashboardHeader from "../../components/employee/DashboardHeader";
import WelcomeCard from "../../components/employee/WelcomeCard";
import LatestNoticeCard from "../../components/employee/LatestNoticeCard";
import QuickLinks from "../../components/employee/QuickLinks";
import LeaveBalance from "../../components/employee/LeaveBalance";
import HelpCard from "../../components/employee/HelpCard";
import {
  CalendarDays,
  Wallet,
  ClipboardCheck,
  FileText,
  ShieldCheck,
  Receipt,
  BookOpen,
  Briefcase,
  User,
  IdCard,
  Headset,
} from "lucide-react";

export default function EmployeeDashboardPage() {
  return (
   <div className="h-screen flex overflow-hidden bg-[#F5F7FB]">

  <Sidebar />

  <div className="flex-1 lg:ml-[260px] flex flex-col">

    <div className="hidden lg:block">
      <DashboardHeader />
    </div>

    <MobileSidebar />

   <main className="flex-1 overflow-y-auto p-5">

  <div className="space-y-5">

    <WelcomeCard />

    <div className="grid lg:grid-cols-3 gap-5">
      <div className="lg:col-span-2">
        <LatestNoticeCard />
      </div>

      <QuickLinks />
    </div>

    <LeaveBalance />

    <HelpCard />

  </div>

</main>

  </div>

</div>
  );
}