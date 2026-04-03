export interface CampaignState {
  // Phase 1
  name: string;
  vertical: string;
  objective: string;
  targetDescription: string;

  // Phase 2
  audienceType: 'existing' | 'new' | null;
  selectedAudienceId: string | null;
  filters: {
    industries: string[];
    jobTitles: string[];
    geography: string[];
    companySizeMin: number;
    companySizeMax: number;
    signals: string[];
    keywords: string;
  };

  // Phase 3
  channels: {
    email: { active: boolean; steps: string; volume: string; abTest: boolean };
    phone: { active: boolean; callType: string; dailyTarget: string; caller: string; notes: string };
    mail: { active: boolean; pieceType: string; trigger: string; trackQr: boolean; personalization: string };
    linkedin: { active: boolean; steps: string; connectionNote: string; cadence: string };
  };

  // Phase 4
  content: {
    email: { subjectA: string; subjectB: string; body: string };
    phone: { opening: string; keyPoints: string; objectionHandling: string; voicemail: string };
    mail: { headline: string; body: string; cta: string };
    linkedin: { connection: string; firstMessage: string; followUp: string; breakUp: string };
  };
}

export const initialCampaignState: CampaignState = {
  name: "Q4 East Coast Expansion",
  vertical: "SaaS",
  objective: "Book Meetings",
  targetDescription: "Director+ of Engineering or VP Platform at Series B/C startups based in NY/Boston with recent funding signals.",
  
  audienceType: 'new',
  selectedAudienceId: null,
  filters: {
    industries: [],
    jobTitles: [],
    geography: [],
    companySizeMin: 50,
    companySizeMax: 1000,
    signals: [],
    keywords: "",
  },

  channels: {
    email: { active: true, steps: "4", volume: "50", abTest: true },
    phone: { active: false, callType: "Cold Call", dailyTarget: "60", caller: "Jordan K.", notes: "" },
    mail: { active: false, pieceType: "Postcard", trigger: "Non-responsive after email step 2", trackQr: true, personalization: "Name + Company" },
    linkedin: { active: false, steps: "3", connectionNote: "", cadence: "Day 2 / Day 5 / Day 9" },
  },

  content: {
    email: { subjectA: "Quick question about {{company}}'s infra", subjectB: "Infrastructure scaling at {{company}}", body: "Hi {{first_name}},\n\nNoticed {{company}} recently raised a Series B - congrats! I imagine scaling your infrastructure is a top priority right now.\n\nWe help teams like yours streamline deployments. Open to a brief chat next week?" },
    phone: { opening: "Hey this is Jordan calling from OS.", keyPoints: "Mention the recent funding.\nAsk about current deployment bottlenecks.", objectionHandling: "If they say they're good: 'Understood, what are you currently using?'", voicemail: "Hey {{first_name}}, Jordan from OS here. Will send you a quick note." },
    mail: { headline: "Scale Faster", body: "Unlock your engineering team's potential.", cta: "Scan to learn more" },
    linkedin: { connection: "Hi {{first_name}}, saw your recent work at {{company}}. Would love to connect.", firstMessage: "Thanks for connecting! I wanted to share something that might be relevant for your team.", followUp: "Just bubbling this up - any thoughts?", breakUp: "No worries if this isn't right now. I'll pull back on reaching out." },
  }
};
