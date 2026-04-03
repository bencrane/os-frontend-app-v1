"use client";

import { meetings } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/ui/status-badge";
import { AnonymizedText } from "@/components/ui/anonymized-text";
import { format } from "date-fns";

export default function MeetingsView() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "CONFIRMED": return "healthy";
      case "COMPLETED": return "completed";
      case "NO_SHOW": return "error";
      case "RESCHEDULED": return "warning";
      default: return "neutral";
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-2xl font-mono uppercase tracking-widest text-foreground font-semibold">Meetings Log</h1>
          <p className="text-sm text-muted-foreground mt-1">Confirmed appointments across all outbound campaigns</p>
        </div>
        <div className="font-mono text-xs text-primary border border-border px-3 py-1 rounded bg-black/40">
          15 MEETINGS THIS MONTH
        </div>
      </div>

      <Card className="bg-card border-border border flex-1 overflow-hidden flex flex-col min-h-0">
        <div className="overflow-auto flex-1">
          <Table>
            <TableHeader className="sticky top-0 bg-background/95 backdrop-blur z-10">
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="font-mono text-xs uppercase w-[150px]">Date & Time</TableHead>
                <TableHead className="font-mono text-xs uppercase w-[250px]">Prospect Details</TableHead>
                <TableHead className="font-mono text-xs uppercase">Source Signal</TableHead>
                <TableHead className="font-mono text-xs uppercase">Conversion Channel</TableHead>
                <TableHead className="font-mono text-xs uppercase text-right w-[150px]">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {meetings.map((mtg) => (
                <TableRow 
                  key={mtg.id} 
                  className="border-border hover:bg-white/5 transition-colors"
                >
                  <TableCell className="font-mono text-xs text-muted-foreground align-top pt-4">
                    <span className="text-foreground">{format(new Date(mtg.date), "MMM dd")}</span>
                    <br />
                    {format(new Date(mtg.date), "HH:mm a") + " ET"}
                  </TableCell>
                  <TableCell className="align-top pt-4">
                    <div className="font-medium text-sm">
                      <AnonymizedText>{mtg.name}</AnonymizedText>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {mtg.title}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-mono text-muted-foreground">
                        <AnonymizedText>{mtg.company}</AnonymizedText>
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider bg-white/5 px-1.5 py-0.5 rounded text-muted-foreground">
                        {mtg.vertical}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="align-top pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-wider bg-black/40 border border-border px-2 py-1 rounded text-primary/80">
                      {mtg.signal}
                    </span>
                  </TableCell>
                  <TableCell className="align-top pt-4">
                    <span className="text-sm border-l-2 border-primary/50 pl-2">
                      {mtg.channel}
                    </span>
                  </TableCell>
                  <TableCell className="text-right align-top pt-4">
                    <StatusBadge 
                      status={getStatusColor(mtg.status)} 
                      label={mtg.status.replace("_", " ")} 
                      dot={mtg.status === "CONFIRMED"} 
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
