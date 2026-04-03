import { CampaignState } from "../types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Users, Filter } from "lucide-react";

interface Props {
  state: CampaignState;
  updateState: (updates: Partial<CampaignState>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function Phase2Audience({ state, updateState, onNext, onBack }: Props) {
  let estimatedContacts = 14020;
  if (state.filters.signals.length > 0) {
    estimatedContacts = estimatedContacts / (state.filters.signals.length + 1);
  }
  estimatedContacts = Math.max(120, estimatedContacts - (state.filters.companySizeMin * 10));
  estimatedContacts = Math.floor(estimatedContacts);

  const toggleSignal = (signal: string) => {
    const current = state.filters.signals;
    const updated = current.includes(signal) 
      ? current.filter(s => s !== signal)
      : [...current, signal];
    updateState({ filters: { ...state.filters, signals: updated } });
  };

  const SIGNALS = [
    "New Filing", "Lapsed Coverage", "Long Hold Period", 
    "Executive Hire", "Expansion Signal", "Distress Signal", "Contract Award"
  ];

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div>
        <h2 className="text-xl font-mono text-foreground tracking-wider uppercase mb-2">Audience Selection</h2>
        <p className="text-sm text-muted-foreground">Select an existing list or define targeting filters.</p>
      </div>

      {!state.audienceType ? (
        <div className="grid grid-cols-2 gap-6">
          <Card 
            className="bg-card border-border p-8 hover:border-primary/50 cursor-pointer transition-colors space-y-4"
            onClick={() => updateState({ audienceType: 'existing' })}
          >
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-mono text-lg text-foreground uppercase tracking-widest">Select Existing</h3>
              <p className="text-sm text-muted-foreground mt-2">Deploy against a pre-built static audience list from the Data Warehouse.</p>
            </div>
          </Card>

          <Card 
            className="bg-card border-border p-8 hover:border-primary/50 cursor-pointer transition-colors space-y-4"
            onClick={() => updateState({ audienceType: 'new' })}
          >
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary">
              <Filter className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-mono text-lg text-foreground uppercase tracking-widest">Build New Audience</h3>
              <p className="text-sm text-muted-foreground mt-2">Query the global dataset with dimensional filters and signals.</p>
            </div>
          </Card>
        </div>
      ) : state.audienceType === 'existing' ? (
        <Card className="bg-card border-border p-8">
           <div className="flex justify-between items-center bg-black/40 p-4 border border-border rounded mb-4">
             <div className="font-mono text-sm">Tech Startups - Series A (NY/SF)</div>
             <div className="font-mono text-xs text-primary">4,521 CONTACTS</div>
           </div>
           <div className="flex justify-between items-center bg-black/40 p-4 border border-border rounded mb-4">
             <div className="font-mono text-sm">Industrial Manufacturing (Midwest)</div>
             <div className="font-mono text-xs text-primary">12,044 CONTACTS</div>
           </div>
           <Button variant="ghost" onClick={() => updateState({ audienceType: null })} className="font-mono text-xs">
             ← Change Mode 
           </Button>
        </Card>
      ) : (
        <Card className="bg-card border-border p-8 space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-primary/10 border-l border-b border-primary/20 px-6 py-4">
            <div className="font-mono text-xs uppercase tracking-widest text-primary mb-1">Estimated Contacts</div>
            <div className="font-mono text-2xl font-bold tracking-tight">{estimatedContacts.toLocaleString()}</div>
          </div>
          
          <div className="max-w-2xl space-y-8">
            <div className="space-y-4">
              <Label className="font-mono text-xs uppercase text-muted-foreground tracking-widest">Industry & Job Titles</Label>
              <Input 
                placeholder="e.g. SaaS, FinTech, VP Eng, CTO" 
                className="bg-black/20 border-border font-mono"
              />
            </div>

            <div className="space-y-4">
              <Label className="font-mono text-xs uppercase text-muted-foreground tracking-widest">Company Size</Label>
              <div className="pt-2">
                <Slider 
                  defaultValue={[state.filters.companySizeMin]} 
                  max={5000} 
                  step={50}
                  onValueChange={(val: number | readonly number[]) => updateState({ filters: { ...state.filters, companySizeMin: Array.isArray(val) ? val[0] : val as number }})}
                />
                <div className="flex justify-between mt-2 font-mono text-xs text-muted-foreground">
                  <span>Min: {state.filters.companySizeMin}</span>
                  <span>Max: 5000+</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <Label className="font-mono text-xs uppercase text-muted-foreground tracking-widest">Signal Filters</Label>
              <div className="grid grid-cols-2 gap-4 mt-2">
                {SIGNALS.map((signal) => (
                  <div key={signal} className="flex items-center space-x-3">
                    <Checkbox 
                      id={signal} 
                      className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                      checked={state.filters.signals.includes(signal)}
                      onCheckedChange={() => toggleSignal(signal)}
                    />
                    <label htmlFor={signal} className="text-sm font-mono leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      {signal}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="pt-4 flex justify-between items-center border-t border-border">
              <Button variant="ghost" onClick={() => updateState({ audienceType: null })} className="font-mono text-xs">
                 ← Change Mode 
              </Button>
              <Button variant="outline" className="font-mono text-xs border-primary text-primary hover:bg-primary/10">
                Save Audience
              </Button>
            </div>
          </div>
        </Card>
      )}

      <div className="flex justify-between pt-4">
        <Button onClick={onBack} variant="outline" className="font-mono uppercase text-xs tracking-wider bg-transparent border-border">
          Back
        </Button>
        <Button 
          onClick={onNext} 
          disabled={!state.audienceType}
          className="bg-foreground text-background hover:bg-foreground/90 font-mono uppercase text-xs tracking-wider px-8 h-10"
        >
          Next Phase
        </Button>
      </div>
    </div>
  );
}
