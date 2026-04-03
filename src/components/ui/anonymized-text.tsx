"use client";

import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

interface AnonymizedTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

export function AnonymizedText({ children, className, ...props }: AnonymizedTextProps) {
  const { isAnonymized } = useAppStore();

  return (
    <span 
      className={cn(
        "transition-all duration-300",
        isAnonymized ? "blur-redact text-muted-foreground" : "",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
