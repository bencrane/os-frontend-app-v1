import { CampaignState } from "../types";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface Props {
  state: CampaignState;
  updateState: (updates: Partial<CampaignState>) => void;
  onNext: () => void;
}

export function Phase1Setup({ state, updateState, onNext }: Props) {
  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div>
        <h2 className="text-xl font-mono text-foreground tracking-wider uppercase mb-2">Campaign Setup</h2>
        <p className="text-sm text-muted-foreground">Define the mission parameters and objective.</p>
      </div>

      <Card className="bg-card border-border p-8 space-y-6">
        <div className="space-y-3">
          <Label className="font-mono text-xs uppercase text-muted-foreground tracking-widest">Campaign Name</Label>
          <Input 
            value={state.name} 
            onChange={(e) => updateState({ name: e.target.value })}
            className="bg-black/20 border-border focus-visible:ring-primary font-mono text-sm"
            placeholder="e.g. Q4 East Coast Expansion"
          />
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-3">
            <Label className="font-mono text-xs uppercase text-muted-foreground tracking-widest">Vertical</Label>
            <Select value={state.vertical || ""} onValueChange={(val) => updateState({ vertical: val as string })}>
              <SelectTrigger className="bg-black/20 border-border focus:ring-primary font-mono text-sm">
                <SelectValue placeholder="Select vertical" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="Wine & Spirits">Wine & Spirits</SelectItem>
                <SelectItem value="Insurance">Insurance</SelectItem>
                <SelectItem value="Factoring">Factoring</SelectItem>
                <SelectItem value="SaaS">SaaS</SelectItem>
                <SelectItem value="Private Equity">Private Equity</SelectItem>
                <SelectItem value="Real Estate">Real Estate</SelectItem>
                <SelectItem value="Custom">Custom</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label className="font-mono text-xs uppercase text-muted-foreground tracking-widest">Campaign Objective</Label>
            <Select value={state.objective || ""} onValueChange={(val) => updateState({ objective: val as string })}>
              <SelectTrigger className="bg-black/20 border-border focus:ring-primary font-mono text-sm">
                <SelectValue placeholder="Select objective" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="Book Meetings">Book Meetings</SelectItem>
                <SelectItem value="Generate Leads">Generate Leads</SelectItem>
                <SelectItem value="Live Transfers">Live Transfers</SelectItem>
                <SelectItem value="Market Intelligence">Market Intelligence</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-3">
          <Label className="font-mono text-xs uppercase text-muted-foreground tracking-widest">Target Description</Label>
          <Textarea 
            value={state.targetDescription}
            onChange={(e) => updateState({ targetDescription: e.target.value })}
            className="bg-black/20 border-border focus-visible:ring-primary font-mono text-sm min-h-[120px]"
            placeholder="e.g. Category managers at spirits distributors in FL and TX targeting brands under $5M revenue."
          />
        </div>
      </Card>

      <div className="flex justify-end pt-4">
        <Button onClick={onNext} className="bg-foreground text-background hover:bg-foreground/90 font-mono uppercase text-xs tracking-wider px-8 h-10">
          Next Phase
        </Button>
      </div>
    </div>
  );
}
