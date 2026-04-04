"use client";

import { Building2, Globe, Sparkles, Clock, Target, CalendarDays } from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";
import { useAppStore } from "@/store/useAppStore";

interface IntelligencePackagesProps {
  domain: string;
  onSelectPackage: (pkg: "sbc" | "alumni") => void;
}

export function IntelligencePackages({ domain, onSelectPackage }: IntelligencePackagesProps) {
  const { isAnonymized } = useAppStore();
  const baseName = domain.split(".")[0];
  const companyName = isAnonymized 
    ? "Company LLC" 
    : baseName.charAt(0).toUpperCase() + baseName.slice(1);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Identity Header */}
      <div className="flex flex-col items-center border-b border-border pb-8">
        <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-6 shadow-xl">
          <Building2 className="w-10 h-10 text-muted-foreground" />
        </div>
        <h1 className="text-3xl font-mono uppercase tracking-widest font-bold text-foreground">
          {companyName}
        </h1>
        <div className="flex items-center gap-2 mt-3 text-muted-foreground font-mono text-sm">
          <Globe className="w-4 h-4" />
          <span>{domain}</span>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-sm tracking-widest uppercase text-muted-foreground flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            Available Intelligence
          </h2>
          <span className="text-xs font-mono text-muted-foreground">Retrieval complete</span>
        </div>

        <div className="grid gap-4">
          {/* Card 1: Primary Target (SBC 2025) */}
          <div 
            onClick={() => onSelectPackage("sbc")}
            className="group relative cursor-pointer border border-border bg-black/20 rounded-xl p-6 transition-all duration-300 hover:border-primary/50 hover:bg-black/40"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 rounded-xl" />
            
            <div className="relative flex items-start justify-between">
              <div className="space-y-4">
                <div>
                  <h3 className="font-mono text-lg font-semibold text-foreground flex items-center gap-2">
                    SBC 2025 — Conference Attendee Prospects
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Decision-makers at gaming & betting companies attending SBC 2025, matched to {companyName}'s ICP
                  </p>
                </div>
                
                <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
                  <div className="flex items-center gap-1.5 border border-border rounded-md px-2 py-1 bg-black/40">
                    <Target className="w-3.5 h-3.5 text-primary" />
                    <span>2,217 Contacts</span>
                  </div>
                  <div className="flex items-center gap-1.5 border border-border rounded-md px-2 py-1 bg-black/40">
                    <Building2 className="w-3.5 h-3.5 text-blue-400" />
                    <span>127 Companies</span>
                  </div>
                  <div className="flex items-center gap-1.5 border border-border rounded-md px-2 py-1 bg-black/40">
                    <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                    <span>5 Tiers</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-end gap-3">
                <StatusBadge status="healthy" label="READY" dot />
                <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
                  <CalendarDays className="w-3.5 h-3.5" />
                  <span>Conference Intelligence</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground/60 transition-opacity opacity-0 group-hover:opacity-100">
                  <span>Click to view details</span>
                  <span className="text-primary font-mono">&gt;</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Secondary / Alumni */}
          <div 
            onClick={() => onSelectPackage("alumni")}
            className="group relative cursor-pointer border border-border bg-black/20 rounded-xl p-6 transition-all duration-300 hover:border-border/80 hover:bg-black/30"
          >
            <div className="relative flex items-start justify-between">
              <div className="space-y-4">
                <div>
                  <h3 className="font-mono text-lg font-semibold text-foreground/80 flex items-center gap-2">
                    {companyName} Customer Alumni — ICP Roles
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Former customers of {companyName} who have moved to new gaming/betting organizations
                  </p>
                </div>
                
                <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
                  <div className="flex items-center gap-1.5 border border-border rounded-md px-2 py-1 bg-black/40">
                    <Target className="w-3.5 h-3.5 text-muted-foreground" />
                    <span>1,547 Contacts</span>
                  </div>
                  <div className="flex items-center gap-1.5 border border-border rounded-md px-2 py-1 bg-black/40">
                    <Building2 className="w-3.5 h-3.5 text-muted-foreground" />
                    <span>20 Companies</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-end gap-3">
                <StatusBadge status="healthy" label="READY" dot />
                <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Alumni Pipeline</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground/60 transition-opacity opacity-0 group-hover:opacity-100">
                  <span>Click to view details</span>
                  <span className="text-muted-foreground font-mono">&gt;</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
