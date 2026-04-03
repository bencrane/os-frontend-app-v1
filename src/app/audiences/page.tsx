import { audiences } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { formatDistanceToNow } from "date-fns";
import { StatusBadge } from "@/components/ui/status-badge";
import { AnonymizedText } from "@/components/ui/anonymized-text";

export default function AudiencesView() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-mono uppercase tracking-widest text-foreground font-semibold">Targeting Audiences</h1>
          <p className="text-sm text-muted-foreground mt-1">Pre-built, continuous signal ingestion segments</p>
        </div>
        <div className="font-mono text-xs text-muted-foreground border border-border px-3 py-1 rounded bg-black/40">
          8 ACTIVE SEGMENTS
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {audiences.map((audience) => (
          <Card key={audience.id} className="bg-card border-border flex flex-col hover:border-primary/50 transition-colors">
            <CardHeader className="pb-3 border-b border-border/50">
              <div className="flex justify-between items-start mb-2 gap-2">
                <StatusBadge 
                  label={audience.status} 
                  status={audience.status === "READY" ? "healthy" : audience.status === "DEPLOYED" ? "active" : "neutral"} 
                  dot 
                />
                <span className="text-xs font-mono bg-white/5 px-2 rounded text-muted-foreground">
                  {audience.vertical}
                </span>
              </div>
              <CardTitle className="text-base leading-snug">
                {/* Blur audience names entirely as they contain location/intent data */}
                <AnonymizedText>{audience.name}</AnonymizedText>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 flex-1">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {audience.description}
              </p>
            </CardContent>
            <CardFooter className="border-t border-border/50 pt-3 flex items-center justify-between bg-black/20">
              <div className="font-mono text-sm font-semibold">
                {audience.contacts.toLocaleString()} <span className="text-xs text-muted-foreground font-normal">CONTACTS</span>
              </div>
              <div className="text-xs font-mono text-muted-foreground">
                Up: {formatDistanceToNow(new Date(audience.lastEnriched), { addSuffix: true })}
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
