"use client";

import * as React from "react";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  full?: boolean;
}

export function Container({ full, className, children, ...props }: ContainerProps) {
  return (
    <div
      className={`mx-auto px-5 ${full ? "w-full" : "w-full max-w-[1320px]"} ${className ?? ""}`}
      {...props}
    >
      {children}
    </div>
  );
}
