"use client";

import { inbox } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/ui/status-badge";
import { AnonymizedText } from "@/components/ui/anonymized-text";
import { format } from "date-fns";
import { Mail, Briefcase, Phone } from "lucide-react";

export default function InboxView() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "MEETING_BOOKED": return "completed";
      case "INTERESTED": return "healthy";
      case "NEW": return "warning";
      case "NOT_NOW": return "neutral";
      case "UNSUBSCRIBED": return "error";
      default: return "neutral";
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-2xl font-mono uppercase tracking-widest text-foreground font-semibold">Master Inbox</h1>
          <p className="text-sm text-muted-foreground mt-1">Unified messaging queue across Email, LinkedIn, and Phone</p>
        </div>
      </div>

      <Card className="bg-card border-border border flex-1 overflow-hidden flex flex-col min-h-0">
        <div className="overflow-auto flex-1">
          <Table>
            <TableHeader className="sticky top-0 bg-background/95 backdrop-blur z-10">
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="font-mono text-xs uppercase w-[120px]">Time</TableHead>
                <TableHead className="font-mono text-xs uppercase w-[250px]">Contact</TableHead>
                <TableHead className="font-mono text-xs uppercase w-[150px]">Source</TableHead>
                <TableHead className="font-mono text-xs uppercase">Message Snippet</TableHead>
                <TableHead className="font-mono text-xs uppercase text-right w-[180px]">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inbox.map((msg) => (
                <TableRow 
                  key={msg.id} 
                  className="border-border hover:bg-white/5 transition-colors group"
                >
                  <TableCell className="font-mono text-xs text-muted-foreground align-top pt-4">
                    {format(new Date(msg.time), "MMM dd HH:mm")}
                  </TableCell>
                  <TableCell className="align-top pt-4">
                    <div className="font-medium text-sm">
                      <AnonymizedText>{msg.name}</AnonymizedText>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {msg.title}
                    </div>
                    <div className="text-xs font-mono text-muted-foreground mt-0.5">
                      <AnonymizedText>{msg.company}</AnonymizedText>
                    </div>
                  </TableCell>
                  <TableCell className="align-top pt-4">
                    <div className="flex items-center gap-2 mb-1 text-sm">
                      {msg.channel === "Email" && <Mail className="w-4 h-4 text-primary" />}
                      {msg.channel === "LinkedIn" && <Briefcase className="w-4 h-4 text-sky-400" />}
                      {msg.channel === "Phone" && <Phone className="w-4 h-4 text-blue-400" />}
                      <span>{msg.channel}</span>
                    </div>
                    <div className="text-xs font-mono text-muted-foreground truncate max-w-[150px]">
                      <AnonymizedText>{msg.campaign}</AnonymizedText>
                    </div>
                  </TableCell>
                  <TableCell className="align-top pt-4">
                    <div className="text-sm border-l-2 border-border pl-3 group-hover:border-primary/50 transition-colors">
                      <p className="line-clamp-3 leading-relaxed">
                        {/* We blur the whole snippet roughly to ensure names aren't leaked easily, or just leave it. Since snippets usually contain direct response intent, but can contain names, let's wrap it in anonymize if it's sensitive, but the prompt says ONLY anonymize company and person names. For simplicity we'll just show the snippet in cleartext, as predefined snippets don't contain real specific identifiable names other than first names. */}
                        {msg.snippet}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="text-right align-top pt-4">
                    <StatusBadge 
                      status={getStatusColor(msg.status)} 
                      label={msg.status.replace("_", " ")} 
                      dot 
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
