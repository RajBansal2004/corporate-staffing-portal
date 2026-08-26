import {
  LayoutDashboard,

  Building2,
  Layers,
  BadgeCheck,
  Users,

  BriefcaseBusiness,
  Building,
  MapPinned,
  ClipboardList,

  UserSearch,
  UserCheck,
  FileUser,
  CalendarCheck2,
  FileBadge2,
  UserPlus,

  CalendarDays,
  Wallet,
  BadgeDollarSign,

  PhoneCall,
  MessagesSquare,

  Image,
  Newspaper,
  MessageSquareQuote,
  CircleHelp,

  BarChart3,

  ShieldCheck,
  Settings,
  LogOut,

  LucideIcon,
  User,
  FileText,
  Landmark,
} from "lucide-react";

export interface SidebarChild {
  title: string;
  href: string;
  icon?: LucideIcon;
}

export interface SidebarItem {
  title: string;
  icon: LucideIcon;

  href?: string;

  children?: SidebarChild[];

  action?: "logout";
}

export interface SidebarSection {
  title: string;

  items: SidebarItem[];
}

export const menus = {
  admin: <SidebarSection[]>[
    // ==============================
    // Dashboard
    // ==============================

    {
      title: "",

      items: [
        {
          title: "Dashboard",

          icon: LayoutDashboard,

          href: "/admin/dashboard",
        },
      ],
    },

    // ==============================
    // Organization
    // ==============================

    {
      items: [
        {
          title: "Organization",

          icon: Building2,

          children: [
            {
              title: "Branches",

              href: "/admin/branches",

              icon: Building2,
            },

            {
              title: "Departments",

              href: "/admin/departments",

              icon: Layers,
            },

            {
              title: "Employees",

              href: "/admin/employees",

              icon: Users,
            },
          ],
        },
      ],
    },

    // ==============================
    // Client Management
    // ==============================

    {
      items: [
        {
          title: "Management",

          icon: BriefcaseBusiness,

          children: [
            {
              title: "Clients",

              href: "/admin/clients",

              icon: Building,
            },

            {
              title: "Client Sites",

              href: "/admin/client-sites",

              icon: MapPinned,
            },

            {
              title: "Requirements",

              href: "/admin/requirements",

              icon: ClipboardList,
            },

            {
              title: "Deployments",

              href: "/admin/deployments",

              icon: Users,
            },
          ],
        },
      ],
    },

    // ==============================
    // Recruitment
    // ==============================

    {
      items: [
        {
          title: "Recruitment",

          icon: UserSearch,

          children: [
            {
              title: "Jobs",

              href: "/admin/jobs",

              icon: BriefcaseBusiness,
            },

            {
              title: "Candidates",

              href: "/admin/candidates",

              icon: UserCheck,
            },

            {
              title: "Applications",

              href: "/admin/applications",

              icon: FileUser,
            },

            {
              title: "Interviews",

              href: "/admin/interviews",

              icon: CalendarCheck2,
            },

            {
              title: "Offers",

              href: "/admin/offers",

              icon: FileBadge2,
            },

            {
              title: "Joinings",

              href: "/admin/joinings",

              icon: UserPlus,
            },
          ],
        },
      ],
    },

    // ==============================
    // HR Operations
    // ==============================

    {
      items: [
        {
          title: "HR Operations",

          icon: CalendarDays,

          children: [
            {
              title: "Attendance",

              href: "/admin/attendance",

              icon: CalendarDays,
            },

            {
              title: "Leave",

              href: "/admin/leaves",

              icon: CalendarCheck2,
            },

            {
              title: "Payroll",

              href: "/admin/payroll",

              icon: Wallet,
            },
              {
              title: "Notice",
              href: "/admin/notices",
              icon: BadgeCheck,
            },
              {
              title: "Notifications",
              href: "/admin/notifications",
              icon: BadgeCheck,
            },
          ],
        },
      ],
    },
    // ==============================
// Document Management
// ==============================

{
  items: [
    {
      title: "All Documents",
      href: "/admin/documents",
      icon: FileText,
    },
  ],
},
    // ==============================
    // Salary Management
    // ==============================

    {
      items: [
        {
          title: "Salary Management",

          icon: BadgeDollarSign,

          children: [
            {
              title: "Salary Heads",

              href: "/admin/salary-heads",

              icon: BadgeDollarSign,
            },

            {
              title: "Salary Structures",

              href: "/admin/salary",

              icon: Layers,
            },

            {
              title: "Employee Salary",

              href: "/admin/employee-salary",

              icon: Users,
            },
          ],
        },
      ],
    },

    // ==============================
    // CRM
    // ==============================

    {
      items: [
        {
          title: "CRM",

          icon: PhoneCall,

          children: [
            {
              title: "Leads",

              href: "/admin/leads",

              icon: PhoneCall,
            },
          ],
        },
      ],
    },

    {
      items: [
        {
          title: "Website CMS",

          icon: Image,

          children: [
            {
              title: "Gallery",

              href: "/admin/gallery",

              icon: Image,
            },

            {
              title: "Testimonials",

              href: "/admin/testimonials",

              icon: MessageSquareQuote,
            },
            {
              title: "Services",
              href: "/admin/services",
              icon: BriefcaseBusiness,
            },

            {
              title: "Industries",
              href: "/admin/industries",
              icon: Building2,
            },
            {
              title: "Certifications",
              href: "/admin/certifications",
              icon: BadgeCheck,
            },
          ],
        },
      ],
    },

    {
      items: [
        {
          title: "Reports",

          icon: BarChart3,

          children: [

            {
              title: "Employee Report",

              href: "/admin/reports/employees",

              icon: Users,
            },

            {
              title: "Attendance Report",

              href: "/admin/reports/attendance",

              icon: CalendarDays,
            },

            {
              title: "Leave Report",

              href: "/admin/reports/leaves",

              icon: CalendarCheck2,
            },

            {
              title: "Payroll Report",

              href: "/admin/reports/payroll",

              icon: Wallet,
            },

            // {
            //   title: "Recruitment Report",

            //   href: "/admin/reports/recruitment",

            //   icon: UserSearch,
            // },

            // {
            //   title: "Client Report",

            //   href: "/admin/reports/clients",

            //   icon: Building,
            // },

            // {
            //   title: "Deployment Report",

            //   href: "/admin/reports/deployments",

            //   icon: MapPinned,
            // },

          ],
        },
      ],
    },

    {
      items: [
        {
          title: "Change Password",

          icon: ShieldCheck,

          href: "/admin/change-password",
        },
      ],
    },
  ],

  employee: [
    {
      title: "",

      items: [
        {
          title: "Dashboard",

          icon: LayoutDashboard,

          href: "/employee/dashboard",
        },
        {
          title: "My Profile",
          icon: User,
          href: "/employee/profile",
        },

        {
          title: "Attendance",

          icon: CalendarDays,

          href: "/employee/attendance",
        },

        {
          title: "Leave",

          icon: CalendarCheck2,

          href: "/employee/leaves",
        },
         {
              title: "Notifications",
              href: "/employee/notifications",
              icon: BadgeCheck,
            },

        {
          title: "Payroll",

          icon: Wallet,

          href: "/employee/payroll",
        },

        {
          title: "Change Password",

          icon: ShieldCheck,

          href: "/employee/change-password",
        },

        {
          title: "Logout",

          icon: LogOut,

          action: "logout",
        },
      ],
    },
  ],
  candidate: [
    {
      title: "",

      items: [

        {
          title: "Dashboard",

          icon: LayoutDashboard,

          href: "/candidate/dashboard",
        },

        {
          title: "My Profile",

          icon: User,

          href: "/candidate/profile",
        },

        {
          title: "My Applications",

          icon: FileUser,

          href: "/candidate/applications",
        },

        {
          title: "Available Jobs",

          icon: BriefcaseBusiness,

          href: "/candidate/jobs",
        },

        {
          title: "Interview Schedule",

          icon: CalendarCheck2,

          href: "/candidate/interviews",
        },

        {
          title: "Offer Letters",

          icon: FileBadge2,

          href: "/candidate/offers",
        },

        {
          title: "Documents",

          icon: FileText,

          href: "/candidate/documents",
        },
         {
              title: "Notifications",
              href: "/candidate/notifications",
              icon: BadgeCheck,
            },

        {
          title: "Change Password",

          icon: Settings,

          href: "/candidate/change-password",
        },

        {
          title: "Logout",

          icon: LogOut,

          action: "logout",
        },

      ],
    },
  ],
};