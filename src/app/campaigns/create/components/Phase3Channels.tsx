import { CampaignState } from "../types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, Inbox, Briefcase } from "lucide-react";

interface Props {
  state: CampaignState;
  updateState: (updates: Partial<CampaignState>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function Phase3Channels({ state, updateState, onNext, onBack }: Props) {
  
  const toggleChannel = (channel: keyof CampaignState['channels']) => {
    updateState({
      channels: {
        ...state.channels,
        [channel]: {
          ...state.channels[channel],
          active: !state.channels[channel].active
        }
      }
    });
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const updateChannelConfig = (channel: keyof CampaignState['channels'], key: string, value: any) => {
    updateState({
      channels: {
        ...state.channels,
        [channel]: {
          ...state.channels[channel],
          [key]: value
        }
      }
    });
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div>
        <h2 className="text-xl font-mono text-foreground tracking-wider uppercase mb-2">Channel Configuration</h2>
        <p className="text-sm text-muted-foreground">Select and shape the outreach sequence across multiple platforms.</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        
        {/* Email Card */}
        <Card className={`border p-6 transition-colors ${state.channels.email.active ? 'bg-card border-primary/50' : 'bg-black/20 border-border opacity-70'}`}>
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <Mail className={`w-5 h-5 ${state.channels.email.active ? 'text-primary' : 'text-muted-foreground'}`} />
              <h3 className="font-mono text-base uppercase tracking-widest">Email</h3>
            </div>
            <Switch checked={state.channels.email.active} onCheckedChange={() => toggleChannel('email')} />
          </div>
          {state.channels.email.active && (
            <div className="space-y-4 pt-4 border-t border-border/50 animate-in fade-in duration-300">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase text-muted-foreground">Steps</Label>
                  <Select value={state.channels.email.steps} onValueChange={(v) => updateChannelConfig('email', 'steps', v)}>
                    <SelectTrigger className="bg-black/40 border-border font-mono h-8"><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="3">3 Steps</SelectItem><SelectItem value="4">4 Steps</SelectItem><SelectItem value="5">5 Steps</SelectItem></SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase text-muted-foreground">Volume/Day</Label>
                  <Select value={state.channels.email.volume} onValueChange={(v) => updateChannelConfig('email', 'volume', v)}>
                    <SelectTrigger className="bg-black/40 border-border font-mono h-8"><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="25">25 / Inbox</SelectItem><SelectItem value="50">50 / Inbox</SelectItem><SelectItem value="75">75 / Inbox</SelectItem></SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex items-center justify-between bg-black/20 p-2 rounded border border-border">
                <span className="font-mono text-xs text-muted-foreground">A/B Testing</span>
                <Switch checked={state.channels.email.abTest} onCheckedChange={(c) => updateChannelConfig('email', 'abTest', c)} />
              </div>
              <p className="text-[10px] uppercase font-mono text-primary/70 tracking-widest mt-4">Isolated infrastructure. Dedicated IPs. Full authentication.</p>
            </div>
          )}
        </Card>

        {/* Phone Card */}
        <Card className={`border p-6 transition-colors ${state.channels.phone.active ? 'bg-card border-primary/50' : 'bg-black/20 border-border opacity-70'}`}>
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <Phone className={`w-5 h-5 ${state.channels.phone.active ? 'text-primary' : 'text-muted-foreground'}`} />
              <h3 className="font-mono text-base uppercase tracking-widest">Phone</h3>
            </div>
            <Switch checked={state.channels.phone.active} onCheckedChange={() => toggleChannel('phone')} />
          </div>
          {state.channels.phone.active && (
            <div className="space-y-4 pt-4 border-t border-border/50 animate-in fade-in duration-300">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase text-muted-foreground">Call Type</Label>
                  <Select value={state.channels.phone.callType} onValueChange={(v) => updateChannelConfig('phone', 'callType', v)}>
                    <SelectTrigger className="bg-black/40 border-border font-mono h-8"><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="Cold Call">Cold Call</SelectItem><SelectItem value="Live Transfer">Live Transfer</SelectItem></SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase text-muted-foreground">Caller Assignment</Label>
                  <Select value={state.channels.phone.caller} onValueChange={(v) => updateChannelConfig('phone', 'caller', v)}>
                    <SelectTrigger className="bg-black/40 border-border font-mono h-8"><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="Jordan K.">Jordan K.</SelectItem><SelectItem value="Marcus R.">Marcus R.</SelectItem><SelectItem value="Priya S.">Priya S.</SelectItem></SelectContent>
                  </Select>
                </div>
              </div>
              <p className="text-[10px] uppercase font-mono text-primary/70 tracking-widest mt-4">Trained human callers. Org chart mapping. Decision maker identification.</p>
            </div>
          )}
        </Card>

        {/* Direct Mail Card */}
        <Card className={`border p-6 transition-colors ${state.channels.mail.active ? 'bg-card border-primary/50' : 'bg-black/20 border-border opacity-70'}`}>
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <Inbox className={`w-5 h-5 ${state.channels.mail.active ? 'text-primary' : 'text-muted-foreground'}`} />
              <h3 className="font-mono text-base uppercase tracking-widest">Direct Mail</h3>
            </div>
            <Switch checked={state.channels.mail.active} onCheckedChange={() => toggleChannel('mail')} />
          </div>
          {state.channels.mail.active && (
            <div className="space-y-4 pt-4 border-t border-border/50 animate-in fade-in duration-300">
              <div className="space-y-2">
                <Label className="font-mono text-xs uppercase text-muted-foreground">Trigger Condition</Label>
                <Select value={state.channels.mail.trigger} onValueChange={(v) => updateChannelConfig('mail', 'trigger', v)}>
                  <SelectTrigger className="bg-black/40 border-border font-mono h-8"><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="Non-responsive after email step 2">Non-responsive Step 2</SelectItem><SelectItem value="Signal-triggered">Signal-Triggered</SelectItem><SelectItem value="All contacts">All Contacts</SelectItem></SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="font-mono text-xs uppercase text-muted-foreground">Personalization</Label>
                <Select value={state.channels.mail.personalization} onValueChange={(v) => updateChannelConfig('mail', 'personalization', v)}>
                  <SelectTrigger className="bg-black/40 border-border font-mono h-8"><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="Name + Company">Name + Company</SelectItem><SelectItem value="Name + Company + Signal Reference">Name + Company + Signal Reference</SelectItem></SelectContent>
                </Select>
              </div>
              <p className="text-[10px] uppercase font-mono text-primary/70 tracking-widest mt-4">Programmatic mail. Variable data. USPS delivery confirmation.</p>
            </div>
          )}
        </Card>

        {/* LinkedIn Card */}
        <Card className={`border p-6 transition-colors ${state.channels.linkedin.active ? 'bg-card border-primary/50' : 'bg-black/20 border-border opacity-70'}`}>
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <Briefcase className={`w-5 h-5 ${state.channels.linkedin.active ? 'text-primary' : 'text-muted-foreground'}`} />
              <h3 className="font-mono text-base uppercase tracking-widest">LinkedIn</h3>
            </div>
            <Switch checked={state.channels.linkedin.active} onCheckedChange={() => toggleChannel('linkedin')} />
          </div>
          {state.channels.linkedin.active && (
            <div className="space-y-4 pt-4 border-t border-border/50 animate-in fade-in duration-300">
               <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase text-muted-foreground">Steps</Label>
                  <Select value={state.channels.linkedin.steps} onValueChange={(v) => updateChannelConfig('linkedin', 'steps', v)}>
                    <SelectTrigger className="bg-black/40 border-border font-mono h-8"><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="3">3 Steps</SelectItem><SelectItem value="4">4 Steps</SelectItem></SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase text-muted-foreground">Cadence</Label>
                  <Select value={state.channels.linkedin.cadence} onValueChange={(v) => updateChannelConfig('linkedin', 'cadence', v)}>
                    <SelectTrigger className="bg-black/40 border-border font-mono h-8"><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="Day 2 / Day 5 / Day 9">Day 2 / Day 5 / Day 9</SelectItem><SelectItem value="Day 3 / Day 7 / Day 12">Day 3 / Day 7 / Day 12</SelectItem></SelectContent>
                  </Select>
                </div>
              </div>
              <p className="text-[10px] uppercase font-mono text-primary/70 tracking-widest mt-4">Automated sequences. Conditional branching. Profile targeting.</p>
            </div>
          )}
        </Card>

      </div>

      {/* Dynamic Timeline Component */}
      <div className="mt-12 bg-black/20 border border-border rounded-lg p-6">
        <h3 className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-6">Generated Sequence Timeline</h3>
        <div className="relative border-l border-border ml-3 pb-4 space-y-6">
          
          {state.channels.email.active && (
            <div className="relative pl-6">
              <div className="absolute w-3 h-3 bg-card border-2 border-primary rounded-full -left-[6.5px] top-1" />
              <div className="font-medium text-sm flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-primary" /> Day 1 • Email Step 1
              </div>
            </div>
          )}
          
          {state.channels.linkedin.active && (
            <div className="relative pl-6">
               <div className="absolute w-3 h-3 bg-card border-2 border-primary rounded-full -left-[6.5px] top-1" />
              <div className="font-medium text-sm flex items-center gap-2">
                <Briefcase className="w-3.5 h-3.5 text-primary" /> Day 2 • LinkedIn Connection Request
              </div>
            </div>
          )}

          {state.channels.email.active && (
            <div className="relative pl-6">
              <div className="absolute w-3 h-3 bg-card border-2 border-primary rounded-full -left-[6.5px] top-1" />
              <div className="font-medium text-sm flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-primary" /> Day 3 • Email Follow-up
              </div>
            </div>
          )}

          {state.channels.phone.active && (
            <div className="relative pl-6">
               <div className="absolute w-3 h-3 bg-card border-2 border-primary rounded-full -left-[6.5px] top-1" />
              <div className="font-medium text-sm flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-primary" /> Day 4 • Phone - Cold Call Attempt 1
              </div>
            </div>
          )}

          {state.channels.linkedin.active && parseInt(state.channels.linkedin.steps) > 1 && (
            <div className="relative pl-6">
               <div className="absolute w-3 h-3 bg-card border-2 border-primary rounded-full -left-[6.5px] top-1" />
              <div className="font-medium text-sm flex items-center gap-2">
                <Briefcase className="w-3.5 h-3.5 text-primary" /> Day 5 • LinkedIn Direct Message
              </div>
            </div>
          )}

          {state.channels.mail.active && (
            <div className="relative pl-6">
               <div className="absolute w-3 h-3 bg-card border-2 border-primary rounded-full -left-[6.5px] top-1" />
              <div className="font-medium text-sm flex items-center gap-2">
                <Inbox className="w-3.5 h-3.5 text-primary" /> Day 10 • Direct Mail Dispatch
              </div>
            </div>
          )}

        </div>
      </div>

      <div className="flex justify-between pt-4">
        <Button onClick={onBack} variant="outline" className="font-mono uppercase text-xs tracking-wider bg-transparent border-border">
          Back
        </Button>
        <Button onClick={onNext} className="bg-foreground text-background hover:bg-foreground/90 font-mono uppercase text-xs tracking-wider px-8 h-10">
          Next Phase
        </Button>
      </div>
    </div>
  );
}
