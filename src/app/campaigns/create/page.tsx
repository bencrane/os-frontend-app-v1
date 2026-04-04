"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { CampaignState, initialCampaignState } from "./types";

import { Phase1Setup } from "./components/Phase1Setup";
import { Phase2Audience } from "./components/Phase2Audience";
import { Phase3Channels } from "./components/Phase3Channels";
import { Phase4Content } from "./components/Phase4Content";
import { Phase5Review } from "./components/Phase5Review";

function ConfiguratorForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [state, setState] = useState<CampaignState>(initialCampaignState);

  useEffect(() => {
    const intent = searchParams.get("demo_intent");
    const count = searchParams.get("count");
    if (intent) {
      const baseName = intent.split(".")[0];
      const companyName = baseName.charAt(0).toUpperCase() + baseName.slice(1);
      
      setState((prev) => ({
        ...prev,
        name: `${companyName} — SBC 2025 Tier Outreach`,
        vertical: "SaaS",
        audienceType: "existing",
        targetDescription: `Targeting ${count ? (+count).toLocaleString() : ""} prospective contacts from the SBC 2025 pipeline for ${companyName}.`,
      }));
    }
  }, [searchParams]);

  const updateState = (updates: Partial<CampaignState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  const nextStep = () => setStep((s) => Math.min(5, s + 1));
  const prevStep = () => setStep((s) => Math.max(1, s - 1));

  const STEPS = [
    "Campaign Setup",
    "Audience Selection",
    "Channel Configuration",
    "Content & Messaging",
    "Review & Launch"
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border pb-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.push("/campaigns")} className="hover:bg-white/5">
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-xl font-mono uppercase tracking-widest text-foreground font-semibold">
              Mission Configurator
            </h1>
            <p className="text-sm text-muted-foreground mt-1">Multi-vector deployment sequence</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground font-mono">STEP {step} / 5</div>
          <div className="text-xs text-primary font-mono font-bold tracking-wider uppercase mt-1">
            {STEPS[step - 1]}
          </div>
        </div>
      </div>

      {/* Progress Bar Visual */}
      <div className="w-full h-1 bg-black/50 rounded-full overflow-hidden flex">
        {[1,2,3,4,5].map((idx) => (
          <div 
            key={idx} 
            className={`flex-1 border-r border-background last:border-0 transition-colors duration-300 ${idx <= step ? 'bg-primary' : 'bg-white/5'}`}
          />
        ))}
      </div>

      {/* Main Content Area */}
      <div className="pt-4">
        {step === 1 && <Phase1Setup state={state} updateState={updateState} onNext={nextStep} />}
        {step === 2 && <Phase2Audience state={state} updateState={updateState} onNext={nextStep} onBack={prevStep} />}
        {step === 3 && <Phase3Channels state={state} updateState={updateState} onNext={nextStep} onBack={prevStep} />}
        {step === 4 && <Phase4Content state={state} updateState={updateState} onNext={nextStep} onBack={prevStep} />}
        {step === 5 && <Phase5Review state={state} onBack={prevStep} />}
      </div>
    </div>
  );
}

export default function CreateCampaignPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-muted-foreground font-mono">Initializing System...</div>}>
      <ConfiguratorForm />
    </Suspense>
  );
}

