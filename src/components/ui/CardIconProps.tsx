"use client";

import { ReactNode } from "react";
import clsx from "clsx";

type CardIconProps = {
  icon: ReactNode;
  label: string;
  value: string | number;
  iconColor?: string;
};

export default function CardIcon({
  icon,
  label,
  value,
  iconColor = "text-white",
}: CardIconProps) {
  return (
    <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-md text-white">
      <div className="flex items-center gap-4">
        <div className={clsx("w-10 h-10", iconColor)}>{icon}</div>
        <div>
          <div className="text-sm text-white/70">{label}</div>
          <div className="text-xl font-bold">{value}</div>
        </div>
      </div>
    </div>
  );
}
