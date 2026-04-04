"use client";

import { useState } from "react";
import { DomainSearch } from "./components/domain-search";
import { IntelligencePackages } from "./components/intelligence-packages";
import { ProspectTable } from "./components/prospect-table";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

type IntelState = "search" | "packages" | "table";

export default function ProspectIntelligencePage() {
  const [currentState, setCurrentState] = useState<IntelState>("search");
  const [domain, setDomain] = useState<string>("");

  const handleResolve = (resolvedDomain: string) => {
    setDomain(resolvedDomain);
    setCurrentState("packages");
  };

  const handleSelectPackage = (pkg: "sbc" | "alumni") => {
    // For demo purposes, we will treat both as leading to the same tabular structure,
    // but in a real app this would load distinct datasets.
    setCurrentState("table");
  };

  const handleBack = () => {
    if (currentState === "table") setCurrentState("packages");
    else if (currentState === "packages") {
      setCurrentState("search");
      setDomain("");
    }
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-300">
      {/* Dynamic Header */}
      <div className="flex items-center justify-between border-b border-border pb-6 mb-8 mt-4 shrink-0">
        <div className="flex items-center gap-4">
          {currentState !== "search" && (
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleBack} 
              className="hover:bg-white/5 h-10 w-10 shrink-0 border border-border/50 bg-black/20"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
          )}
          <div>
            <h1 className="text-xl font-mono uppercase tracking-widest text-foreground font-semibold">
              Prospect Intelligence
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Data enrichment & targeting resolution
            </p>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-xs text-primary font-mono font-bold tracking-wider uppercase flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            Live Query System
          </div>
        </div>
      </div>

      {/* Main Sandbox Area */}
      <div className="flex-1 flex flex-col relative w-full overflow-y-auto">
        {currentState === "search" && (
          <DomainSearch onResolve={handleResolve} />
        )}

        {currentState === "packages" && (
          <IntelligencePackages 
            domain={domain} 
            onSelectPackage={handleSelectPackage} 
          />
        )}

        {currentState === "table" && (
          <ProspectTable domain={domain} />
        )}
      </div>
    </div>
  );
}
