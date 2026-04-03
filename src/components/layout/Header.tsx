"use client";

import { useAppStore } from "@/store/useAppStore";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Activity } from "lucide-react";

export function Header() {
  const { isAnonymized, toggleAnonymize } = useAppStore();

  return (
    <header className="h-14 border-b border-border bg-background fixed top-0 right-0 left-16 z-40 flex items-center px-6 justify-between shrink-0">
      <div className="flex items-center gap-2">
        <span className="font-mono text-sm tracking-wider font-semibold text-foreground">
          OUTBOUND SOLUTIONS
        </span>
        <span className="text-muted-foreground font-mono text-sm">//</span>
        <span className="font-mono text-sm text-muted-foreground">
          GTM COMMAND CENTER
        </span>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 border border-border rounded-full px-3 py-1 bg-black/20">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
          <span className="font-mono text-xs text-primary uppercase tracking-wider">
            System Status: Nominal
          </span>
        </div>
        
        <div className="flex items-center space-x-2 border-l border-border pl-6">
          <Switch 
            id="anonymize-mode" 
            checked={isAnonymized}
            onCheckedChange={toggleAnonymize}
            className="data-[state=checked]:bg-primary"
          />
          <Label htmlFor="anonymize-mode" className="font-mono text-xs uppercase cursor-pointer">
            Anonymize
          </Label>
        </div>
      </div>
    </header>
  );
}
