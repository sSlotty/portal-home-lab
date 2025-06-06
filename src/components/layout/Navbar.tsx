"use client";

import { menuItems } from "@/app/constants/menu";
import { useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import clsx from "clsx";

type NavbarProps = {
  onToggle: () => void;
  isSidebarOpen: boolean;
  isMobile: boolean;
};

const navbarItems = menuItems.filter(
  (item) => item.position === "navbar" || item.position === "both"
);

export default function Navbar({
  onToggle,
  isSidebarOpen,
  isMobile,
}: NavbarProps) {
  const router = useRouter();

  const navbarClass = clsx(
    "p-4 bg-white/10 backdrop-blur-md border-b border-white/20 shadow-sm z-20 transition-all duration-300",
    {
      "ml-0": !isSidebarOpen || isMobile,
    }
  );

  return (
    <header className={navbarClass}>
      {/* Header top row */}
      <div className="flex justify-between items-center flex-wrap gap-y-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggle}
            className="text-white md:inline-flex"
            aria-label="Toggle Sidebar"
          >
            <Menu size={24} />
          </button>
          <h1 className="text-xl font-bold">Dashboard</h1>
        </div>
        <div className="text-sm opacity-80 hidden md:block">12 Dec 2025</div>
      </div>

      {/* Mobile menu items */}
      {isMobile && (
        <div className="mt-4 flex gap-2 overflow-x-auto">
          {navbarItems.map((item) => (
            <button
              key={item.path}
              onClick={() => router.push(item.path)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition text-sm text-white whitespace-nowrap"
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
