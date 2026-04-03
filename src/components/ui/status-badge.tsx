import { cn } from "@/lib/utils";

type StatusType = "healthy" | "warning" | "error" | "neutral" | "active" | "paused" | "completed";

interface StatusBadgeProps {
  status: StatusType;
  label: string;
  className?: string;
  dot?: boolean;
}

export function StatusBadge({ status, label, className, dot = false }: StatusBadgeProps) {
  const variants = {
    healthy: "text-green-400 bg-green-400/10 border-green-400/20",
    active: "text-green-400 bg-green-400/10 border-green-400/20",
    warning: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    paused: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    error: "text-red-400 bg-red-400/10 border-red-400/20",
    neutral: "text-muted-foreground bg-muted border-border",
    completed: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  };

  const dotColors = {
    healthy: "bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]",
    active: "bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]",
    warning: "bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.5)]",
    paused: "bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.5)]",
    error: "bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.5)]",
    neutral: "bg-muted-foreground",
    completed: "bg-blue-400",
  };

  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-xs font-mono uppercase tracking-wider", variants[status], className)}>
      {dot && (
        <span className={cn("w-1.5 h-1.5 rounded-full", dotColors[status])} />
      )}
      {label}
    </span>
  );
}
