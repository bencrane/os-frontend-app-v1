"use client";

import { useState } from "react";
import { signals } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/ui/status-badge";
import { AnonymizedText } from "@/components/ui/anonymized-text";
import { format } from "date-fns";

const VERTICALS = ["All", "Wine & Spirits", "Insurance", "Factoring", "SaaS"];

export default function SignalsView() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredSignals = activeTab === "All" 
    ? signals 
    : signals.filter(s => s.vertical === activeTab);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-2xl font-mono uppercase tracking-widest text-foreground font-semibold">Signal Intelligence feed</h1>
          <p className="text-sm text-muted-foreground mt-1">Real-time webhook ingestion and intent mapping</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-border pb-px shrink-0">
        {VERTICALS.map(v => (
          <button
            key={v}
            onClick={() => setActiveTab(v)}
            className={`px-4 py-2 font-mono text-xs tracking-wider uppercase border-b-2 transition-colors ${
              activeTab === v 
                ? "border-primary text-primary" 
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {v}
          </button>
        ))}
      </div>

      <Card className="bg-card border-border border flex-1 overflow-hidden flex flex-col min-h-0">
        <div className="overflow-auto flex-1">
          <Table>
            <TableHeader className="sticky top-0 bg-background/95 backdrop-blur z-10">
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="font-mono text-xs uppercase w-[120px]">Time</TableHead>
                <TableHead className="font-mono text-xs uppercase w-[150px]">Source</TableHead>
                <TableHead className="font-mono text-xs uppercase w-[180px]">Signal Type</TableHead>
                <TableHead className="font-mono text-xs uppercase">Description / Intent payload</TableHead>
                <TableHead className="font-mono text-xs uppercase">Matched Audience</TableHead>
                <TableHead className="font-mono text-xs uppercase text-right">Action Taken</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSignals.map((signal) => (
                <TableRow 
                  key={signal.id} 
                  className="border-border hover:bg-white/5 transition-colors group"
                >
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {format(new Date(signal.timestamp), "MMM dd HH:mm")}
                  </TableCell>
                  <TableCell>
                    <span className="font-mono text-[10px] uppercase tracking-wider bg-black/40 border border-border px-2 py-1 rounded text-primary/80">
                      {signal.source}
                    </span>
                  </TableCell>
                  <TableCell className="font-mono text-xs">
                    {signal.type}
                  </TableCell>
                  <TableCell className="text-sm">
                    <AnonymizedText>{signal.description}</AnonymizedText>
                  </TableCell>
                  <TableCell className="text-sm">
                    <AnonymizedText>{signal.audience}</AnonymizedText>
                  </TableCell>
                  <TableCell className="text-right">
                    <StatusBadge 
                      status={signal.action === "OUTREACH_TRIGGERED" ? "healthy" : signal.action === "QUEUED" ? "warning" : "error"} 
                      label={signal.action} 
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
