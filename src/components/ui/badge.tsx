"use client";

import * as React from "react";

type BadgeVariant = "default" | "secondary" | "success" | "warning" | "destructive" | "outline";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  const base = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors";

  const variants: Record<BadgeVariant, string> = {
    default: "bg-[#1464f4] text-white border-transparent",
    secondary: "bg-neutral-100 text-neutral-800 border-neutral-200",
    success: "bg-emerald-50 text-emerald-700 border-emerald-100",
    warning: "bg-amber-50 text-amber-800 border-amber-100",
    destructive: "bg-red-50 text-red-700 border-red-100",
    outline: "bg-transparent text-neutral-600 border-neutral-200",
  };

  return (
    <span className={`${base} ${variants[variant]} ${className ?? ""}`} {...props} />
  );
}
