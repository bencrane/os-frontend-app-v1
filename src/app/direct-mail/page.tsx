"use client";

import { directMail } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/ui/status-badge";
import { AnonymizedText } from "@/components/ui/anonymized-text";
import { format } from "date-fns";
import { CheckCircle2, Package, QrCode, Mailbox } from "lucide-react";

export default function DirectMailView() {
  const getDeliveryStatusColor = (status: string) => {
    switch (status) {
      case "DELIVERED": return "healthy";
      case "IN_TRANSIT": return "warning";
      case "RETURNED": return "error";
      default: return "neutral";
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-2xl font-mono uppercase tracking-widest text-foreground font-semibold">Direct Mail Orchestration</h1>
          <p className="text-sm text-muted-foreground mt-1">Physical mailings tracking and QR attribution</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 shrink-0">
        <Card className="bg-card border-border">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-xs font-mono uppercase text-muted-foreground">Sent (MTD)</CardTitle>
            <Mailbox className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-mono text-foreground font-bold">1,842</div>
          </CardContent>
        </Card>
        
        <Card className="bg-card border-border">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-xs font-mono uppercase text-muted-foreground">Delivered</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent className="flex items-baseline justify-between">
            <div className="text-3xl font-mono text-primary font-bold">1,780</div>
            <div className="text-xs font-mono text-muted-foreground">96.6%</div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-xs font-mono uppercase text-muted-foreground">QR Scans</CardTitle>
            <QrCode className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="flex items-baseline justify-between">
            <div className="text-3xl font-mono text-foreground font-bold">412</div>
            <div className="text-xs font-mono text-muted-foreground">23.1%</div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-xs font-mono uppercase text-muted-foreground">In Transit</CardTitle>
            <Package className="w-4 h-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-mono text-foreground font-bold">48</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border border flex-1 overflow-hidden flex flex-col min-h-0">
        <div className="overflow-auto flex-1">
          <Table>
            <TableHeader className="sticky top-0 bg-background/95 backdrop-blur z-10">
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="font-mono text-xs uppercase w-[120px]">Sent Date</TableHead>
                <TableHead className="font-mono text-xs uppercase w-[220px]">Recipient</TableHead>
                <TableHead className="font-mono text-xs uppercase w-[150px]">Mail Type</TableHead>
                <TableHead className="font-mono text-xs uppercase w-[150px]">Delivery Status</TableHead>
                <TableHead className="font-mono text-xs uppercase w-[180px]">QR Scan</TableHead>
                <TableHead className="font-mono text-xs uppercase">Automated Follow-up</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {directMail.map((mail) => (
                <TableRow 
                  key={mail.id} 
                  className="border-border hover:bg-white/5 transition-colors group"
                >
                  <TableCell className="font-mono text-xs text-muted-foreground pt-4 align-top">
                    {format(new Date(mail.sent), "MMM dd")}
                  </TableCell>
                  <TableCell className="pt-4 align-top">
                    <div className="font-medium text-sm">
                      <AnonymizedText>{mail.name}</AnonymizedText>
                    </div>
                    <div className="flex items-center gap-2 mt-1 line-clamp-1">
                      <span className="text-xs font-mono text-muted-foreground">
                        <AnonymizedText>{mail.company}</AnonymizedText>
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1 truncate">
                      <AnonymizedText>{mail.campaign}</AnonymizedText>
                    </div>
                  </TableCell>
                  <TableCell className="pt-4 align-top">
                    <span className="text-sm border-l-2 border-border pl-2 group-hover:border-primary/50 transition-colors">
                      {mail.type}
                    </span>
                  </TableCell>
                  <TableCell className="pt-4 align-top">
                    <StatusBadge 
                      status={getDeliveryStatusColor(mail.deliveryStatus)} 
                      label={mail.deliveryStatus.replace("_", " ")} 
                      dot={mail.deliveryStatus !== "RETURNED"} 
                    />
                  </TableCell>
                  <TableCell className="pt-4 align-top">
                    {mail.qrScanned === "SCANNED" ? (
                      <div className="flex flex-col">
                        <span className="text-xs font-mono text-primary font-bold inline-flex items-center gap-1.5 border border-primary/20 bg-primary/10 px-2 py-0.5 rounded-full w-fit">
                          <QrCode className="w-3 h-3" /> SCANNED
                        </span>
                        <span className="text-[10px] font-mono text-muted-foreground mt-1.5 ml-1">
                          {format(new Date(mail.qrTime!), "MMM dd HH:mm")}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs font-mono text-muted-foreground uppercase border border-border px-2 py-0.5 rounded-full w-fit">
                        No scan
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="pt-4 align-top">
                    <span className="text-sm text-muted-foreground">
                      {mail.action}
                    </span>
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
