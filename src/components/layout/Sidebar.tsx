"use client";

import { usePathname, useRouter } from "next/navigation";
import { menuItems } from "@/app/constants/menu";
import clsx from "clsx";
import Image from "next/image";
import { X, LogOut } from "lucide-react";

const sidebarItems = menuItems.filter(
  (item) => item.position === "sidebar" || item.position === "both"
);

type SidebarProps = {
  isOpen: boolean;
  isMobile: boolean;
  onClose: () => void;
};

export default function Sidebar({ isOpen, isMobile, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleClick = (path: string) => {
    router.push(path);
    if (isMobile) onClose();
  };

  const handleLogout = () => {
    // 👉 Add your logout logic here
    console.log("Logout triggered");
    // router.push("/login"); // or redirect to login
  };

  const isCollapsed = !isMobile && !isOpen;

  return (
    <aside
      className={clsx(
        "fixed top-0 left-0 z-40 h-full px-4 py-6 text-white transition-all duration-300 backdrop-blur-md border-r border-white/20 bg-white/10 flex flex-col",
        {
          "w-64": !isCollapsed,
          "w-20": isCollapsed,
          "translate-x-0": isOpen || !isMobile,
          "-translate-x-full": isMobile && !isOpen,
        }
      )}
    >
      {/* Close Button (Mobile Only) */}
      {isMobile && (
        <div className="flex justify-end mb-4">
          <button onClick={onClose} aria-label="Close Sidebar">
            <X size={24} />
          </button>
        </div>
      )}

      {/* Avatar Section */}
      <div className="mb-8 flex flex-col items-center">
        <Image
          src="https://i.pravatar.cc/100"
          alt="avatar"
          width={isCollapsed ? 40 : 56}
          height={isCollapsed ? 40 : 56}
          className="rounded-full border-2 border-white/30"
        />
        {!isCollapsed && (
          <>
            <div className="text-lg font-semibold mt-2">Your Name</div>
            <div className="text-sm text-white/70">UI UX Designer</div>
          </>
        )}
      </div>

      {/* Menu Items */}
      <nav className="flex flex-col gap-2 text-white/80 flex-1">
        {sidebarItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => handleClick(item.path)}
              className={clsx(
                "flex items-center gap-3 px-3 py-3 rounded-xl transition",
                isCollapsed ? "justify-center" : "justify-start",
                isActive
                  ? "bg-white/20 text-white"
                  : "hover:bg-white/10 hover:text-white"
              )}
            >
              {item.icon}
              {!isCollapsed && <span className="text-sm">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="pt-4">
        <button
          onClick={handleLogout}
          className={clsx(
            "w-full py-2 rounded-xl transition flex items-center gap-2 hover:bg-white/10",
            isCollapsed ? "justify-center" : "justify-start",
            "text-white/80 hover:text-white px-3"
          )}
        >
          <LogOut size={18} />
          {!isCollapsed && <span className="text-sm">Logout</span>}
        </button>
      </div>
    </aside>
  );
}
