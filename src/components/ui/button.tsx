"use client";

import * as React from "react";

export type ButtonVariant = "default" | "destructive" | "outline" | "ghost" | "link";
export type ButtonSize = "default" | "sm" | "lg" | "icon";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
}

function buttonVariant(variant: ButtonVariant): string {
  switch (variant) {
    case "default":
      return "bg-[#1464f4] text-white shadow-sm hover:bg-[#0b4bcc] focus-visible:ring-2 focus-visible:ring-[#1464f4]/30 active:scale-[0.98]";
    case "destructive":
      return "bg-red-600 text-white shadow-sm hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-red-600/30 active:scale-[0.98]";
    case "outline":
      return "border border-neutral-200 bg-white text-neutral-900 shadow-sm hover:bg-neutral-50 hover:border-neutral-300 focus-visible:ring-2 focus-visible:ring-[#1464f4]/30 active:scale-[0.98]";
    case "ghost":
      return "bg-transparent text-neutral-700 hover:bg-neutral-100 focus-visible:ring-2 focus-visible:ring-neutral-200/30 active:scale-[0.98]";
    case "link":
      return "text-[#1464f4] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[#1464f4]/30";
  }
}

function buttonSize(size: ButtonSize): string {
  switch (size) {
    case "default":
      return "h-11 px-5 py-2 text-sm";
    case "sm":
      return "h-9 px-4 text-xs";
    case "lg":
      return "h-12 px-8 text-base";
    case "icon":
      return "h-10 w-10 p-0";
  }
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? "span" : "button";
    return (
      <Comp
        ref={ref}
        type="button"
        className={`relative inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus:outline-none disabled:pointer-events-none disabled:opacity-50 ${buttonVariant(variant)} ${buttonSize(size)} ${className ?? ""}`}
        {...props}
      >
        {children}
      </Comp>
    );
  },
);

Button.displayName = "Button";

export { Button };
