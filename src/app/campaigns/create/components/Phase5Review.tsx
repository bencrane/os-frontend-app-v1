import { useState } from "react";
import { useRouter } from "next/navigation";
import { CampaignState } from "../types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Inbox, Briefcase } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Props {
  state: CampaignState;
  onBack: () => void;
}

export function Phase5Review({ state, onBack }: Props) {
  const router = useRouter();
  const [isDeploying, setIsDeploying] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const activeChannels = Object.values(state.channels).filter(conf => conf.active);

  const handleDeploy = () => {
    setIsDeploying(true);
    // Simulate deployment delay
    setTimeout(() => {
      router.push("/campaigns");
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div>
        <h2 className="text-xl font-mono text-foreground tracking-wider uppercase mb-2">Review & Launch</h2>
        <p className="text-sm text-muted-foreground">Verify mission parameters before finalizing deployment.</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        
        {/* Runbook Info */}
        <Card className="col-span-2 bg-card border-border p-6 space-y-6">
          <div>
            <h3 className="font-mono text-sm uppercase tracking-widest text-muted-foreground mb-4 border-b border-border/50 pb-2">Campaign Parameters</h3>
            <div className="grid grid-cols-2 gap-y-4">
              <div>
                <div className="text-[10px] font-mono text-muted-foreground uppercase">Name</div>
                <div className="font-mono text-sm">{state.name}</div>
              </div>
              <div>
                <div className="text-[10px] font-mono text-muted-foreground uppercase">Objective</div>
                <div className="font-mono text-sm">{state.objective}</div>
              </div>
               <div className="col-span-2">
                <div className="text-[10px] font-mono text-muted-foreground uppercase">Target Description</div>
                <div className="font-mono text-sm text-primary">{state.targetDescription}</div>
              </div>
            </div>
          </div>

          <div>
             <h3 className="font-mono text-sm uppercase tracking-widest text-muted-foreground mb-4 border-b border-border/50 pb-2">Audience Target</h3>
             <div className="flex justify-between items-center bg-black/20 p-4 rounded border border-border">
               <div>
                  <div className="font-mono text-sm">{state.audienceType === 'new' ? 'Dynamic Query (New)' : 'Static List (Existing)'}</div>
                  {state.audienceType === 'new' && <div className="text-xs text-muted-foreground font-mono mt-1">Filters: {state.filters.companySizeMin}+ Employees | {state.filters.signals.length} Signals</div>}
               </div>
               <div className="text-right">
                  <div className="font-mono text-lg text-primary tracking-tighter">~{state.audienceType === 'new' ? '14,020' : '4,521'}</div>
                  <div className="font-mono text-[10px] uppercase text-muted-foreground">Contacts</div>
               </div>
             </div>
          </div>

        </Card>

        {/* Channels Summary */}
        <Card className="bg-card border-border p-6 space-y-6">
          <h3 className="font-mono text-sm uppercase tracking-widest text-muted-foreground border-b border-border/50 pb-2">Active Channels ({activeChannels.length})</h3>
          
          <div className="space-y-4">
            {state.channels.email.active && (
              <div className="flex items-center gap-3 bg-black/20 p-3 rounded border border-border">
                <Mail className="w-4 h-4 text-primary" />
                <div>
                  <div className="font-mono text-xs">Email Sequence</div>
                  <div className="font-mono text-[10px] text-muted-foreground uppercase">{state.channels.email.steps} Steps • {state.channels.email.volume}/day</div>
                </div>
              </div>
            )}
            {state.channels.phone.active && (
              <div className="flex items-center gap-3 bg-black/20 p-3 rounded border border-border">
                <Phone className="w-4 h-4 text-primary" />
                <div>
                  <div className="font-mono text-xs">Voice / Phone</div>
                  <div className="font-mono text-[10px] text-muted-foreground uppercase">{state.channels.phone.callType}</div>
                </div>
              </div>
            )}
            {state.channels.mail.active && (
              <div className="flex items-center gap-3 bg-black/20 p-3 rounded border border-border">
                <Inbox className="w-4 h-4 text-primary" />
                <div>
                  <div className="font-mono text-xs">Direct Mail Asset</div>
                  <div className="font-mono text-[10px] text-muted-foreground uppercase">{state.channels.mail.trigger}</div>
                </div>
              </div>
            )}
            {state.channels.linkedin.active && (
              <div className="flex items-center gap-3 bg-black/20 p-3 rounded border border-border">
                <Briefcase className="w-4 h-4 text-primary" />
                <div>
                  <div className="font-mono text-xs">LinkedIn Outreach</div>
                  <div className="font-mono text-[10px] text-muted-foreground uppercase">{state.channels.linkedin.steps} Steps</div>
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-border/50">
            <div className="text-[10px] font-mono text-muted-foreground uppercase">Estimated Start</div>
            <div className="font-mono text-sm text-primary mt-1">
               {state.channels.email.active ? '48 Hours (Warming)' : 'Immediately'}
            </div>
          </div>
        </Card>

      </div>

      <div className="flex justify-between pt-8">
        <Button onClick={onBack} variant="outline" className="font-mono uppercase text-xs tracking-wider bg-transparent border-border">
          Back
        </Button>
        <div className="space-x-4">
          <Button variant="outline" className="font-mono uppercase text-xs tracking-wider bg-black/50 border-border hover:bg-white/5 text-foreground px-6">
            Save as Draft
          </Button>
          <Button onClick={() => setShowModal(true)} className="bg-foreground text-background hover:bg-foreground/90 font-mono uppercase text-xs tracking-wider px-8 h-10">
            Deploy Campaign
          </Button>
        </div>
      </div>

      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="bg-card border-border sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-mono uppercase tracking-widest text-primary">Confirm Deployment</DialogTitle>
            <DialogDescription className="text-sm font-mono mt-4 text-foreground/80 leading-relaxed">
              Confirm deployment of <span className="text-primary font-bold">{state.name}</span> to <span className="font-bold">~{state.audienceType === 'new' ? '14,020' : '4,521'}</span> contacts across <span className="font-bold">{activeChannels.length}</span> channels. 
              <br/><br/>
              This action will provision infrastructure and begin outreach {state.channels.email.active ? 'within 48 hours' : 'immediately'}.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-4 mt-6">
            <Button variant="outline" onClick={() => setShowModal(false)} className="font-mono uppercase text-xs tracking-wider bg-transparent border-border" disabled={isDeploying}>
              Cancel
            </Button>
            <Button 
              onClick={handleDeploy} 
              disabled={isDeploying}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono uppercase text-xs tracking-wider px-6"
            >
              {isDeploying ? 'Deploying...' : 'Confirm & Deploy'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
