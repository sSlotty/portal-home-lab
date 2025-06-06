"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import useIsMobile from "@/hooks/useIsMobile";
import clsx from "clsx";
import "@/styles/globals.css";

type ClientLayoutProps = {
  children: React.ReactNode;
};

export default function ClientLayout({ children }: ClientLayoutProps) {
  const isMobile = useIsMobile();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // 📱 Set sidebar default visibility based on device
  useEffect(() => {
    setSidebarOpen(!isMobile);
  }, [isMobile]);

  return (
    <div className="flex min-h-screen relative overflow-hidden bg-gradient-to-br from-[#8e44ad] via-[#6c5ce7] to-[#2d3436] text-white">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        isMobile={isMobile}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div
        className={clsx(
          "flex-1 flex flex-col transition-all duration-300",
          !isMobile && sidebarOpen ? "md:ml-64" : "md:ml-20", // 64 when open, 20 when collapsed
          isMobile && sidebarOpen ? "translate-x-64" : ""
        )}
      >
        <Navbar
          onToggle={() => setSidebarOpen(!sidebarOpen)}
          isSidebarOpen={sidebarOpen}
          isMobile={isMobile}
        />
        <main className="flex-1 p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
