import { CampaignState } from "../types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  state: CampaignState;
  updateState: (updates: Partial<CampaignState>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function Phase4Content({ state, updateState, onNext, onBack }: Props) {

  const updateContent = (channel: keyof CampaignState['content'], key: string, value: string) => {
    updateState({
      content: {
        ...state.content,
        [channel]: {
          ...state.content[channel],
          [key]: value
        }
      }
    });
  };

  const activeChannels = Object.values(state.channels).filter(conf => conf.active);

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div>
        <h2 className="text-xl font-mono text-foreground tracking-wider uppercase mb-2">Content & Messaging</h2>
        <p className="text-sm text-muted-foreground">Configure the outreach content for active channels.</p>
      </div>

      {activeChannels.length === 0 && (
        <Card className="bg-card border-border p-8 text-center">
          <p className="font-mono text-sm text-muted-foreground">No channels selected. Please go back and active at least one outreach channel.</p>
        </Card>
      )}

      {state.channels.email.active && (
        <Card className="bg-card border-border p-6 space-y-6">
          <div className="border-b border-border/50 pb-4 flex justify-between items-center">
            <h3 className="font-mono text-lg uppercase tracking-widest text-primary">Email Content</h3>
            <Button variant="outline" className="font-mono text-[10px] uppercase border-border">Preview Email</Button>
          </div>
          
          {state.channels.email.abTest ? (
            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-3">
                 <Label className="font-mono text-xs uppercase text-muted-foreground">Subject Line A</Label>
                 <Input 
                   value={state.content.email.subjectA} 
                   onChange={(e) => updateContent('email', 'subjectA', e.target.value)} 
                   className="bg-black/20 border-border font-mono text-sm" 
                 />
               </div>
               <div className="space-y-3">
                 <Label className="font-mono text-xs uppercase text-muted-foreground">Subject Line B</Label>
                 <Input 
                   value={state.content.email.subjectB} 
                   onChange={(e) => updateContent('email', 'subjectB', e.target.value)} 
                   className="bg-black/20 border-border font-mono text-sm" 
                 />
               </div>
            </div>
          ) : (
            <div className="space-y-3">
               <Label className="font-mono text-xs uppercase text-muted-foreground">Subject Line</Label>
               <Input 
                 value={state.content.email.subjectA} 
                 onChange={(e) => updateContent('email', 'subjectA', e.target.value)} 
                 className="bg-black/20 border-border font-mono text-sm" 
               />
            </div>
          )}

          <div className="space-y-3">
             <Label className="font-mono text-xs uppercase text-muted-foreground">Body Copy</Label>
             <Textarea 
               value={state.content.email.body} 
               onChange={(e) => updateContent('email', 'body', e.target.value)} 
               className="bg-black/20 border-border font-mono text-sm min-h-[150px]" 
             />
             <p className="text-[10px] uppercase font-mono text-primary/70 tracking-widest">Use {`{{first_name}}, {{company}}, {{signal}}`} as merge variables.</p>
          </div>
        </Card>
      )}

      {state.channels.phone.active && (
        <Card className="bg-card border-border p-6 space-y-6">
          <div className="border-b border-border/50 pb-4">
            <h3 className="font-mono text-lg uppercase tracking-widest text-primary">Phone Script Details</h3>
          </div>
          <div className="grid grid-cols-2 gap-6">
             <div className="space-y-3">
               <Label className="font-mono text-xs uppercase text-muted-foreground">Opening Line</Label>
               <Textarea 
                 value={state.content.phone.opening} 
                 onChange={(e) => updateContent('phone', 'opening', e.target.value)} 
                 className="bg-black/20 border-border font-mono text-sm min-h-[80px]" 
               />
             </div>
             <div className="space-y-3">
               <Label className="font-mono text-xs uppercase text-muted-foreground">Key Talking Points</Label>
               <Textarea 
                 value={state.content.phone.keyPoints} 
                 onChange={(e) => updateContent('phone', 'keyPoints', e.target.value)} 
                 className="bg-black/20 border-border font-mono text-sm min-h-[80px]" 
               />
             </div>
             <div className="space-y-3">
               <Label className="font-mono text-xs uppercase text-muted-foreground">Objection Handling</Label>
               <Textarea 
                 value={state.content.phone.objectionHandling} 
                 onChange={(e) => updateContent('phone', 'objectionHandling', e.target.value)} 
                 className="bg-black/20 border-border font-mono text-sm min-h-[80px]" 
               />
             </div>
             <div className="space-y-3">
               <Label className="font-mono text-xs uppercase text-muted-foreground">Voicemail Script</Label>
               <Textarea 
                 value={state.content.phone.voicemail} 
                 onChange={(e) => updateContent('phone', 'voicemail', e.target.value)} 
                 className="bg-black/20 border-border font-mono text-sm min-h-[80px]" 
               />
             </div>
          </div>
        </Card>
      )}

      {state.channels.mail.active && (
        <Card className="bg-card border-border p-6 space-y-6">
          <div className="border-b border-border/50 pb-4 flex justify-between items-center">
            <h3 className="font-mono text-lg uppercase tracking-widest text-primary">Direct Mail Asset</h3>
            <Button variant="outline" className="font-mono text-[10px] uppercase border-border">Preview Postcard</Button>
          </div>
          <div className="grid grid-cols-2 gap-6">
             <div className="space-y-3">
               <Label className="font-mono text-xs uppercase text-muted-foreground">Headline</Label>
               <Input 
                 value={state.content.mail.headline} 
                 onChange={(e) => updateContent('mail', 'headline', e.target.value)} 
                 className="bg-black/20 border-border font-mono text-sm" 
               />
             </div>
             <div className="space-y-3">
               <Label className="font-mono text-xs uppercase text-muted-foreground">CTA Text</Label>
               <Input 
                 value={state.content.mail.cta} 
                 onChange={(e) => updateContent('mail', 'cta', e.target.value)} 
                 className="bg-black/20 border-border font-mono text-sm" 
               />
             </div>
             <div className="col-span-2 space-y-3">
               <Label className="font-mono text-xs uppercase text-muted-foreground">Body Copy</Label>
               <Textarea 
                 value={state.content.mail.body} 
                 onChange={(e) => updateContent('mail', 'body', e.target.value)} 
                 className="bg-black/20 border-border font-mono text-sm min-h-[100px]" 
               />
             </div>
          </div>
        </Card>
      )}

       {state.channels.linkedin.active && (
        <Card className="bg-card border-border p-6 space-y-6">
          <div className="border-b border-border/50 pb-4">
            <h3 className="font-mono text-lg uppercase tracking-widest text-primary">LinkedIn Sequence</h3>
          </div>
          <div className="grid grid-cols-2 gap-6">
             <div className="space-y-3">
               <Label className="font-mono text-xs uppercase text-muted-foreground">Connection Request Note</Label>
               <Textarea 
                 value={state.content.linkedin.connection} 
                 onChange={(e) => updateContent('linkedin', 'connection', e.target.value)} 
                 className="bg-black/20 border-border font-mono text-sm min-h-[80px]" 
                 maxLength={300}
               />
             </div>
             <div className="space-y-3">
               <Label className="font-mono text-xs uppercase text-muted-foreground">First Message</Label>
               <Textarea 
                 value={state.content.linkedin.firstMessage} 
                 onChange={(e) => updateContent('linkedin', 'firstMessage', e.target.value)} 
                 className="bg-black/20 border-border font-mono text-sm min-h-[80px]" 
               />
             </div>
             <div className="space-y-3">
               <Label className="font-mono text-xs uppercase text-muted-foreground">Follow-Up Message</Label>
               <Textarea 
                 value={state.content.linkedin.followUp} 
                 onChange={(e) => updateContent('linkedin', 'followUp', e.target.value)} 
                 className="bg-black/20 border-border font-mono text-sm min-h-[80px]" 
               />
             </div>
             <div className="space-y-3">
               <Label className="font-mono text-xs uppercase text-muted-foreground">Break-Up Message</Label>
               <Textarea 
                 value={state.content.linkedin.breakUp} 
                 onChange={(e) => updateContent('linkedin', 'breakUp', e.target.value)} 
                 className="bg-black/20 border-border font-mono text-sm min-h-[80px]" 
               />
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
          disabled={activeChannels.length === 0}
          className="bg-foreground text-background hover:bg-foreground/90 font-mono uppercase text-xs tracking-wider px-8 h-10"
        >
          Next Phase
        </Button>
      </div>
    </div>
  );
}
