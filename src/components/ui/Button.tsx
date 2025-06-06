"use client";

import clsx from "clsx";
import { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  fullWidth?: boolean;
  customColor?: string; // 👈 new prop for custom Tailwind class
};

export default function Button({
  children,
  className,
  variant = "primary",
  fullWidth = false,
  customColor,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "px-4 py-2 rounded-xl font-medium transition-all duration-200 ease-in-out shadow-md",
        fullWidth && "w-full",
        !customColor &&
          variant === "primary" &&
          "bg-gradient-to-br from-purple-500 to-indigo-500 text-white hover:brightness-110",
        !customColor &&
          variant === "secondary" &&
          "bg-white/10 text-white hover:bg-white/20 border border-white/20",
        !customColor &&
          variant === "ghost" &&
          "bg-transparent text-white hover:bg-white/10",
        customColor, // 👈 overrides the variant classes if defined
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
