"use client";

import { useState } from "react";
import { campaigns } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/ui/status-badge";
import { AnonymizedText } from "@/components/ui/anonymized-text";
import { Mail, Phone, Inbox, Briefcase, ChevronRight, Activity } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CampaignsView() {
  const [selectedCampaign, setSelectedCampaign] = useState<typeof campaigns[0] | null>(null);

  const getStatusType = (status: string) => {
    if (status === "ACTIVE") return "active";
    if (status === "PAUSED") return "warning";
    return "neutral";
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-mono uppercase tracking-widest text-foreground font-semibold">Campaign Operations</h1>
          <p className="text-sm text-muted-foreground mt-1">Multi-channel orchestration and sequence tracking</p>
        </div>
        <Link href="/campaigns/create">
          <Button variant="outline" className="font-mono uppercase text-xs tracking-wider bg-black/50 border-border hover:bg-white/5 text-foreground px-6">
            Create Campaign
          </Button>
        </Link>
      </div>

      <Card className="bg-card border-border border">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="font-mono text-xs uppercase w-[300px]">Campaign Name</TableHead>
              <TableHead className="font-mono text-xs uppercase">Target Segment</TableHead>
              <TableHead className="font-mono text-xs uppercase">Channels</TableHead>
              <TableHead className="font-mono text-xs uppercase text-right">Contacted</TableHead>
              <TableHead className="font-mono text-xs uppercase text-right">Meetings</TableHead>
              <TableHead className="font-mono text-xs uppercase w-[120px]">Status</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {campaigns.map((campaign) => (
              <TableRow 
                key={campaign.id} 
                className="border-border hover:bg-white/5 cursor-pointer group transition-colors"
                onClick={() => setSelectedCampaign(campaign)}
              >
                <TableCell className="font-medium">
                  <AnonymizedText>{campaign.name}</AnonymizedText>
                  <div className="text-xs font-mono text-muted-foreground mt-1">{campaign.vertical}</div>
                </TableCell>
                <TableCell className="text-sm">
                  <AnonymizedText>{campaign.audience}</AnonymizedText>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    {campaign.channels.includes('email') && <Mail className="w-4 h-4" />}
                    {campaign.channels.includes('phone') && <Phone className="w-4 h-4" />}
                    {campaign.channels.includes('mail') && <Inbox className="w-4 h-4" />}
                    {campaign.channels.includes('linkedin') && <Briefcase className="w-4 h-4" />}
                  </div>
                </TableCell>
                <TableCell className="text-right font-mono text-sm">{campaign.metrics.contacted.toLocaleString()}</TableCell>
                <TableCell className="text-right font-mono text-sm text-primary font-bold">{campaign.metrics.meetings}</TableCell>
                <TableCell>
                  <StatusBadge status={getStatusType(campaign.status)} label={campaign.status} dot />
                </TableCell>
                <TableCell>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <Sheet open={!!selectedCampaign} onOpenChange={(open) => !open && setSelectedCampaign(null)}>
        <SheetContent className="w-[500px] sm:max-w-none border-l border-border bg-card p-0 flex flex-col">
          {selectedCampaign && (
            <>
              <SheetHeader className="p-6 border-b border-border bg-black/40">
                <div className="flex justify-between items-start mb-2">
                  <StatusBadge status={getStatusType(selectedCampaign.status)} label={selectedCampaign.status} />
                  <div className="text-xs font-mono bg-white/5 px-2 py-1 rounded text-muted-foreground">
                    {selectedCampaign.vertical}
                  </div>
                </div>
                <SheetTitle className="text-xl">
                  <AnonymizedText>{selectedCampaign.name}</AnonymizedText>
                </SheetTitle>
                <SheetDescription className="font-mono text-xs">
                  Target: <AnonymizedText>{selectedCampaign.audience}</AnonymizedText>
                </SheetDescription>
              </SheetHeader>

              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                {/* Visual Timeline */}
                <div className="space-y-4">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Sequence Timeline</h3>
                  <div className="relative border-l border-border ml-3 pb-4 space-y-8">
                    
                    {selectedCampaign.channels.includes('email') && (
                      <div className="relative pl-6">
                        <div className="absolute w-3 h-3 bg-card border-2 border-primary rounded-full -left-[6.5px] top-1" />
                        <div className="font-medium text-sm flex items-center gap-2">
                          <Mail className="w-3.5 h-3.5 text-primary" /> Step 1: Email Outreach
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">Day 1 • Initiated sequence</div>
                        <div className="grid grid-cols-2 gap-4 mt-3 bg-black/20 p-3 rounded border border-border">
                          <div className="font-mono text-xs"><span className="text-muted-foreground">Sent:</span> {selectedCampaign.metrics.contacted}</div>
                          <div className="font-mono text-xs"><span className="text-muted-foreground">Opened:</span> {selectedCampaign.metrics.opens} ({Math.round(selectedCampaign.metrics.opens / selectedCampaign.metrics.contacted * 100 || 0)}%)</div>
                        </div>
                      </div>
                    )}

                    {selectedCampaign.channels.includes('phone') && (
                      <div className="relative pl-6">
                        <div className="absolute w-3 h-3 bg-card border-2 border-primary rounded-full -left-[6.5px] top-1" />
                        <div className="font-medium text-sm flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-primary" /> Step 2: Parallel Call
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">Day 3 • If no reply</div>
                        <div className="grid grid-cols-2 gap-4 mt-3 bg-black/20 p-3 rounded border border-border">
                          <div className="font-mono text-xs"><span className="text-muted-foreground">Calls:</span> {selectedCampaign.metrics.callsMade}</div>
                          <div className="font-mono text-xs"><span className="text-muted-foreground">Connected:</span> {selectedCampaign.metrics.callsConnected}</div>
                        </div>
                      </div>
                    )}

                    {selectedCampaign.channels.includes('mail') && (
                      <div className="relative pl-6">
                        <div className="absolute w-3 h-3 bg-card border-2 border-primary rounded-full -left-[6.5px] top-1" />
                        <div className="font-medium text-sm flex items-center gap-2">
                          <Inbox className="w-3.5 h-3.5 text-primary" /> Step 3: Direct Mail Dispatch
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">Day 10 • Postcard / Kit</div>
                        <div className="grid grid-cols-2 gap-4 mt-3 bg-black/20 p-3 rounded border border-border">
                          <div className="font-mono text-xs"><span className="text-muted-foreground">Sent:</span> {selectedCampaign.metrics.mailSent}</div>
                          <div className="font-mono text-xs"><span className="text-muted-foreground">Delivered:</span> {selectedCampaign.metrics.mailDelivered}</div>
                        </div>
                      </div>
                    )}

                    {(selectedCampaign.channels.includes('linkedin') || !selectedCampaign.channels.includes('mail')) && (
                      <div className="relative pl-6">
                        <div className="absolute w-3 h-3 bg-card border-2 border-border rounded-full -left-[6.5px] top-1" />
                        <div className="font-medium text-sm text-muted-foreground flex items-center gap-2">
                          <Activity className="w-3.5 h-3.5" /> Step 4: Final Follow-up
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">Day 14 • Wrap up sequence</div>
                      </div>
                    )}

                  </div>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
