"use client";

import { useState } from "react";
import { Terminal } from "lucide-react";

interface DomainSearchProps {
  onResolve: (domain: string) => void;
}

export function DomainSearch({ onResolve }: DomainSearchProps) {
  const [domain, setDomain] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain.trim()) return;
    
    setIsSearching(true);
    // Simulate resolution delay for demo purposes
    setTimeout(() => {
      onResolve(domain.trim().toLowerCase());
    }, 800);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center -mt-20 animate-in fade-in duration-500">
      <div className="w-full max-w-xl space-y-6">
        <div className="flex flex-col items-center space-y-4 mb-12">
          <div className="w-16 h-16 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center">
            <Terminal className="w-8 h-8 text-muted-foreground" />
          </div>
          <div className="text-center">
            <h2 className="font-mono text-lg text-foreground uppercase tracking-widest font-semibold">
              Target Resolution
            </h2>
            <p className="text-sm text-muted-foreground mt-2 font-mono">
              Provide domain to initiate intelligence retrieval.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/50 to-emerald-500/50 rounded-lg blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
          <div className="relative flex items-center bg-black/40 border border-border rounded-lg overflow-hidden focus-within:border-primary/50 transition-colors">
            <div className="pl-4 pr-3 flex items-center justify-center">
              <span className="text-primary font-mono select-none">&gt;</span>
            </div>
            <input
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="Enter company domain..."
              className="w-full bg-transparent py-4 outline-none font-mono text-foreground placeholder:text-muted-foreground/50"
              autoFocus
              disabled={isSearching}
            />
            {isSearching && (
              <div className="pr-4 flex items-center">
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
