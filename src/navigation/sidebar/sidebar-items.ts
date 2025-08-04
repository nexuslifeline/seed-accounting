import {
  ShoppingBag,
  Forklift,
  Mail,
  MessageSquare,
  Calendar,
  Kanban,
  ReceiptText,
  Users,
  Lock,
  Fingerprint,
  SquareArrowUpRight,
  LayoutDashboard,
  ChartBar,
  Banknote,
  Gauge,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

export interface NavSubItem {
  title: string;
  url: string;
  icon?: LucideIcon;
  comingSoon?: boolean;
  newTab?: boolean;
  isNew?: boolean;
}

export interface NavMainItem {
  title: string;
  url: string;
  icon?: LucideIcon;
  subItems?: NavSubItem[];
  comingSoon?: boolean;
  newTab?: boolean;
  isNew?: boolean;
}

export interface NavGroup {
  id: number;
  label?: string;
  items: NavMainItem[];
}

export const sidebarItems: NavGroup[] = [
  {
    id: 1,
    label: "Overview",
    items: [
      {
        title: "Dashboard",
        url: "/dashboard/default",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    id: 2,
    label: "Journal",
    items: [
      {
        title: "Journal Entry",
        url: "/journal/entry",
        icon: ChartBar,
      },
      {
        title: "Chart of Accounts",
        url: "/journal/chart-of-accounts",
        icon: Banknote,
      },
      {
        title: "Account Types",
        url: "/journal/account-types",
        icon: Gauge,
      },
    ],
  },
  {
    id: 3,
    label: "Reports",
    items: [
      {
        title: "Profit & Loss Statement",
        url: "/reports/profit-loss",
        icon: ChartBar,
      },
      {
        title: "Balance Sheet",
        url: "/reports/balance-sheet",
        icon: Banknote,
      },
      {
        title: "Cash Flow Statement",
        url: "/reports/cash-flow",
        icon: Gauge,
      },
      {
        title: "Trial Balance",
        url: "/reports/trial-balance",
        icon: GraduationCap,
      },
      {
        title: "General Ledger",
        url: "/reports/general-ledger",
        icon: Forklift,
      },
    ],
  },
  {
    id: 4,
    label: "Pages",
    items: [
      {
        title: "Email",
        url: "/mail",
        icon: Mail,
        comingSoon: true,
      },
      {
        title: "Chat",
        url: "/chat",
        icon: MessageSquare,
        comingSoon: true,
      },
      {
        title: "Calendar",
        url: "/calendar",
        icon: Calendar,
        comingSoon: true,
      },
      {
        title: "Kanban",
        url: "/kanban",
        icon: Kanban,
        comingSoon: true,
      },
      {
        title: "Invoice",
        url: "/invoice",
        icon: ReceiptText,
        comingSoon: true,
      },
      {
        title: "Users",
        url: "/users",
        icon: Users,
        comingSoon: true,
      },
      {
        title: "Roles",
        url: "/roles",
        icon: Lock,
        comingSoon: true,
      },
      {
        title: "Authentication",
        url: "/auth",
        icon: Fingerprint,
        subItems: [
          { title: "Login", url: "/auth/login", newTab: true },
          { title: "Register", url: "/auth/register", newTab: true },
        ],
      },
    ],
  },
  {
    id: 3,
    label: "Misc",
    items: [
      {
        title: "Others",
        url: "/others",
        icon: SquareArrowUpRight,
        comingSoon: true,
      },
    ],
  },
];
