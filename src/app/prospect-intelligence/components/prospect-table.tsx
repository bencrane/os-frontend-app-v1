"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/store/useAppStore";
import { DEMO_PROSPECTS } from "../lib/mock-data";
import { Building2, Globe, ExternalLink, ArrowRight, ShieldAlert, CheckSquare, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ProspectTableProps {
  domain: string;
}

export function ProspectTable({ domain }: ProspectTableProps) {
  const router = useRouter();
  const { isAnonymized } = useAppStore();
  const [selectedTiers, setSelectedTiers] = useState<number[]>([1]); // Default Tier 1 selected
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());

  // Filtering Logic
  const filteredProspects = useMemo(() => {
    return DEMO_PROSPECTS.filter(p => selectedTiers.length === 0 || selectedTiers.includes(p.tier));
  }, [selectedTiers]);

  // Handle tier click
  const toggleTier = (tier: number) => {
    setSelectedTiers(prev => {
      if (prev.includes(tier)) {
        return prev.filter(t => t !== tier);
      }
      return [...prev, tier].sort();
    });
  };

  // Row Selection Logic
  const toggleRow = (id: string) => {
    setSelectedRows(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedRows.size === filteredProspects.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(filteredProspects.map(p => p.id)));
    }
  };

  // Fake absolute count based on filtering
  const baseCount = 2217;
  const filteredCount = useMemo(() => {
    if (selectedTiers.length === 0) return baseCount;
    // rough approximation for demo: tier 1 ~ 15%, tier 2 ~ 20%, tier 3 ~ 25%, tier 4 ~ 20%, tier 5 ~ 20%
    const scaleMap: Record<number, number> = { 1: 0.15, 2: 0.20, 3: 0.25, 4: 0.20, 5: 0.20 };
    const scaledCount = selectedTiers.reduce((acc, tier) => acc + (baseCount * scaleMap[tier]), 0);
    return Math.floor(scaledCount);
  }, [selectedTiers]);

  const selectedCount = selectedRows.size > 0 
    // If they manually selected rows, scale it up relative to the filter for the demo narrative
    ? Math.floor((selectedRows.size / filteredProspects.length) * filteredCount) 
    : 0;

  // Render Tier Badges
  const TierBadge = ({ tier }: { tier: number }) => {
    const tierColors: Record<number, string> = {
      1: "text-green-400 bg-green-400/10 border-green-400/30",
      2: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
      3: "text-blue-400 bg-blue-400/10 border-blue-400/30",
      4: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
      5: "text-muted-foreground bg-white/5 border-border",
    };
    
    return (
      <span className={cn("inline-flex items-center px-2 py-0.5 rounded border text-[10px] font-mono tracking-wider", tierColors[tier])}>
        TIER {tier}
      </span>
    );
  };

  // Transition to campaign creation
  const handleCreateCampaign = () => {
    const tiersParam = selectedTiers.length > 0 ? selectedTiers.join(",") : "all";
    // Passing demo intent and metadata via url query so the Create Campaign page can intercept it
    router.push(`/campaigns/create?demo_intent=${domain}&tiers=${tiersParam}&count=${selectedCount || filteredCount}`);
  };

  const isAllSelected = selectedRows.size === filteredProspects.length && filteredProspects.length > 0;
  const hasSelection = selectedRows.size > 0;

  return (
    <div className="w-full space-y-6 animate-in fade-in duration-500 pb-20">
      {/* Header and Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-mono uppercase tracking-widest text-foreground font-semibold">
            SBC 2025 Pipeline
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Showing <span className="text-primary font-mono">{filteredCount.toLocaleString()}</span> of {baseCount.toLocaleString()} total contacts
          </p>
        </div>
        
        <Button 
          onClick={handleCreateCampaign}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-mono uppercase tracking-wider relative group overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-2">
            Create Campaign <ArrowRight className="w-4 h-4" />
          </span>
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        </Button>
      </div>

      {/* Filters Bar */}
      <div className="flex items-center gap-4 py-3 px-4 border border-border bg-black/20 rounded-lg">
        <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider hidden sm:block">
          Filter Segments:
        </span>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5].map((tier) => {
            const isSelected = selectedTiers.includes(tier);
            const tierNames = [
              "Whale Accounts",
              "Mid/Regional",
              "iGaming First",
              "Suppliers & B2B",
              "Emerging/Tribal"
            ];
            return (
              <button
                key={tier}
                onClick={() => toggleTier(tier)}
                className={cn(
                  "px-3 py-1.5 rounded-md border text-xs font-mono transition-all flex items-center gap-2",
                  isSelected 
                    ? "border-primary/50 bg-primary/10 text-primary" 
                    : "border-border bg-black/40 text-muted-foreground hover:border-white/20 hover:text-foreground"
                )}
              >
                <div className={cn("w-2 h-2 rounded-full", isSelected ? "bg-primary shadow-[0_0_8px_rgba(34,197,94,0.6)]" : "bg-muted-foreground/50")} />
                T{tier}: {tierNames[tier - 1]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table Container */}
      <div className="border border-border rounded-lg bg-black/20 overflow-hidden relative">
        {isAnonymized && (
          <div className="absolute top-2 right-2 z-10 flex items-center gap-1.5 px-3 py-1 rounded bg-black/80 border border-green-500/30 text-green-400 text-xs font-mono">
            <ShieldAlert className="w-3.5 h-3.5" />
            ANONYMIZED
          </div>
        )}
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs font-mono uppercase tracking-wider text-muted-foreground bg-black/40 border-b border-border">
              <tr>
                <th className="px-4 py-3 w-[40px]">
                  <button onClick={toggleAll} className="opacity-70 hover:opacity-100 transition-opacity flex items-center">
                    {isAllSelected ? <CheckSquare className="w-4 h-4 text-primary" /> : <Square className="w-4 h-4" />}
                  </button>
                </th>
                <th className="px-4 py-3 border-r border-border/50">Prospect / Role</th>
                <th className="px-4 py-3 border-r border-border/50">Company</th>
                <th className="px-4 py-3 border-r border-border/50">Classification</th>
                <th className="px-4 py-3">Profile</th>
              </tr>
            </thead>
            <tbody>
              {filteredProspects.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-muted-foreground font-mono">
                    No prospects match the selected tiers.
                  </td>
                </tr>
              ) : (
                filteredProspects.map((prospect) => {
                  const isSelected = selectedRows.has(prospect.id);
                  return (
                    <tr 
                      key={prospect.id} 
                      className={cn(
                        "border-b border-border/50 transition-colors hover:bg-white/5",
                        isSelected ? "bg-primary/5" : ""
                      )}
                    >
                      <td className="px-4 py-3">
                        <button onClick={() => toggleRow(prospect.id)} className="opacity-70 hover:opacity-100 transition-opacity flex items-center">
                          {isSelected ? <CheckSquare className="w-4 h-4 text-primary" /> : <Square className="w-4 h-4" />}
                        </button>
                      </td>
                      <td className="px-4 py-3 border-r border-border/50">
                        <div className="font-semibold text-foreground">
                          {isAnonymized ? `Candidate ${prospect.id.toUpperCase()}` : prospect.name}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">{prospect.title}</div>
                      </td>
                      <td className="px-4 py-3 border-r border-border/50">
                        <div className="flex items-center gap-2">
                          <Building2 className="w-3.5 h-3.5 text-muted-foreground" />
                          <span className="font-mono text-foreground/90">
                            {isAnonymized ? `Target Company ${prospect.tier}` : prospect.company}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <Globe className="w-3 h-3 text-muted-foreground/60" />
                          <span className={cn(
                            "text-xs font-mono text-muted-foreground/60",
                            isAnonymized && "blur-[3px] select-none"
                          )}>
                            {isAnonymized ? "redacted.com" : prospect.domain}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 border-r border-border/50">
                        <div className="flex flex-col gap-2 items-start">
                          <TierBadge tier={prospect.tier} />
                          <span className="text-xs font-mono text-muted-foreground border border-white/10 bg-black/40 px-2 py-0.5 rounded">
                            {prospect.category}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <a 
                          href="#" 
                          onClick={(e) => e.preventDefault()}
                          className="inline-flex items-center justify-center w-8 h-8 rounded bg-[#0A66C2]/10 text-[#0A66C2] hover:bg-[#0A66C2]/20 transition-colors border border-[#0A66C2]/20"
                          title={isAnonymized ? "Redacted Profile" : prospect.linkedin}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        
        {/* Selection Footer (Appears when rows selected) */}
        {hasSelection && (
          <div className="bg-black border-t border-primary/30 p-3 flex justify-between items-center animate-in slide-in-from-bottom flex-wrap gap-4">
            <span className="text-sm font-mono text-primary">
              <span className="font-bold">{selectedCount.toLocaleString()}</span> derived contacts selected
            </span>
            <span className="text-xs text-muted-foreground font-mono">
              Note: Exact matching to ICP logic occurs asynchronously before dispatch.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
