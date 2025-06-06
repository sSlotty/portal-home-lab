import { Home, FileText, CreditCard, Target, Settings } from "lucide-react";

export type MenuItem = {
  label: string;
  path: string;
  icon: React.ReactNode;
  position: "sidebar" | "navbar" | "both";
};

export const menuItems: MenuItem[] = [
  {
    label: "Overview",
    path: "/dashboard",
    icon: <Home size={18} />,
    position: "sidebar",
  },
  {
    label: "Transactions",
    path: "/transactions",
    icon: <FileText size={18} />,
    position: "both",
  },
  {
    label: "Cards",
    path: "/cards",
    icon: <CreditCard size={18} />,
    position: "both",
  },
  {
    label: "Goals",
    path: "/goals",
    icon: <Target size={18} />,
    position: "sidebar",
  },
  {
    label: "Settings",
    path: "/settings",
    icon: <Settings size={18} />,
    position: "navbar",
  },
];
