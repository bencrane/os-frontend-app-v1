export type ProspectCategory = "SBC Leaders" | "Operators" | "VPs" | "Market Expansion" | "Product Owners";

export interface Prospect {
  id: string;
  name: string;
  title: string;
  company: string;
  domain: string;
  tier: 1 | 2 | 3 | 4 | 5;
  category: ProspectCategory;
  linkedin: string;
}

// Generate realistic looking data for a 60-90 second Loom demo.
// Total records will be a subset of the full 2,217 to ensure performance, 
// but we'll show ~40 prospects out of the theoretical 2,217.
export const DEMO_PROSPECTS: Prospect[] = [
  // Tier 1 (Large US Multi-State Operators)
  { id: "p001", name: "Sarah Jenkins", title: "VP Product Operations", company: "DraftKings", domain: "draftkings.com", tier: 1, category: "SBC Leaders", linkedin: "linkedin.com/in/sarah-j-dk" },
  { id: "p002", name: "Michael Chen", title: "Director, Sports Betting strategy", company: "DraftKings", domain: "draftkings.com", tier: 1, category: "Operators", linkedin: "linkedin.com/in/mchen-dk" },
  { id: "p003", name: "David Rodriguez", title: "VP Interactive", company: "FanDuel", domain: "fanduel.com", tier: 1, category: "SBC Leaders", linkedin: "linkedin.com/in/drodriguez-fd" },
  { id: "p004", name: "Emma Walsh", title: "Head of Gaming Product", company: "FanDuel", domain: "fanduel.com", tier: 1, category: "Product Owners", linkedin: "linkedin.com/in/ewalsh-fd" },
  { id: "p005", name: "Thomas O'Connor", title: "Chief Operations Officer", company: "BetMGM", domain: "betmgm.com", tier: 1, category: "SBC Leaders", linkedin: "linkedin.com/in/toconnor-mgm" },
  { id: "p006", name: "Jessica Lin", title: "VP Casino Expansion", company: "BetMGM", domain: "betmgm.com", tier: 1, category: "Market Expansion", linkedin: "linkedin.com/in/jlin-mgm" },
  { id: "p007", name: "Marcus Johnson", title: "SVP Strategy", company: "Caesars Digital", domain: "caesars.com", tier: 1, category: "SBC Leaders", linkedin: "linkedin.com/in/mjohnson-czr" },
  
  // Tier 2 (Mid-Size / Regional Operators)
  { id: "p008", name: "Amanda Stewart", title: "VP Digital Operations", company: "Rush Street Interactive", domain: "rushstreetinteractive.com", tier: 2, category: "VPs", linkedin: "linkedin.com/in/astewart-rsi" },
  { id: "p009", name: "Brian Sullivan", title: "Head of Sportsbook", company: "Rush Street Interactive", domain: "rushstreetinteractive.com", tier: 2, category: "Operators", linkedin: "linkedin.com/in/bsullivan-rsi" },
  { id: "p010", name: "Catherine Hughes", title: "Director of Interactive", company: "Penn Entertainment", domain: "pennentertainment.com", tier: 2, category: "Operators", linkedin: "linkedin.com/in/chughes-penn" },
  { id: "p011", name: "Daniel Park", title: "VP Emerging Markets", company: "Penn Entertainment", domain: "pennentertainment.com", tier: 2, category: "Market Expansion", linkedin: "linkedin.com/in/dpark-penn" },
  { id: "p012", name: "Ethan Wright", title: "Head of iGaming", company: "Hard Rock Digital", domain: "hardrockdigital.com", tier: 2, category: "SBC Leaders", linkedin: "linkedin.com/in/ewright-hr" },
  { id: "p013", name: "Fiona Li", title: "Product Director", company: "Hard Rock Digital", domain: "hardrockdigital.com", tier: 2, category: "Product Owners", linkedin: "linkedin.com/in/fli-hr" },
  { id: "p014", name: "Gregory Smith", title: "VP Operations", company: "WynnBET", domain: "wynnbet.com", tier: 2, category: "VPs", linkedin: "linkedin.com/in/gsmith-wynn" },
  { id: "p015", name: "Helen Turner", title: "Director Strategy", company: "PointsBet", domain: "pointsbet.com", tier: 2, category: "Operators", linkedin: "linkedin.com/in/hturner-pb" },

  // Tier 3 (iGaming-First & Casino Operators)
  { id: "p016", name: "Ian Cooper", title: "VP Casino", company: "Golden Nugget Online", domain: "goldennuggetcasino.com", tier: 3, category: "VPs", linkedin: "linkedin.com/in/icooper-gn" },
  { id: "p017", name: "Julia Roberts", title: "Director interactive", company: "Bally's Interactive", domain: "ballys.com", tier: 3, category: "Operators", linkedin: "linkedin.com/in/jroberts-bally" },
  { id: "p018", name: "Kevin Patel", title: "Head of Gaming", company: "Resorts Digital", domain: "resortsac.com", tier: 3, category: "Product Owners", linkedin: "linkedin.com/in/kpatel-resorts" },
  { id: "p019", name: "Laura Davis", title: "SVP Innovation", company: "Mohegan Digital", domain: "mohegangaming.com", tier: 3, category: "SBC Leaders", linkedin: "linkedin.com/in/ldavis-mohegan" },
  { id: "p020", name: "Omar Hassan", title: "VP Digital", company: "Foxwoods Interactive", domain: "foxwoods.com", tier: 3, category: "VPs", linkedin: "linkedin.com/in/ohassan-fw" },
  
  // Tier 4 (Sports Betting Suppliers & Platforms)
  { id: "p021", name: "Paul Miller", title: "Chief Technology Officer", company: "Kambi", domain: "kambi.com", tier: 4, category: "SBC Leaders", linkedin: "linkedin.com/in/pmiller-kambi" },
  { id: "p022", name: "Quinn Peterson", title: "VP Product Architecture", company: "OpenBet", domain: "openbet.com", tier: 4, category: "Product Owners", linkedin: "linkedin.com/in/qpeterson-ob" },
  { id: "p023", name: "Rachel Adams", title: "Director Commercial", company: "Genius Sports", domain: "geniussports.com", tier: 4, category: "Market Expansion", linkedin: "linkedin.com/in/radams-gs" },
  { id: "p024", name: "Steven Black", title: "Head of Infrastructure", company: "Sportradar", domain: "sportradar.com", tier: 4, category: "Operators", linkedin: "linkedin.com/in/sblack-sr" },
  { id: "p025", name: "Tina Wallace", title: "SVP Distribution", company: "IGT", domain: "igt.com", tier: 4, category: "VPs", linkedin: "linkedin.com/in/twallace-igt" },
  { id: "p026", name: "Victor Stone", title: "VP Strategic Partnerships", company: "Evolution", domain: "evolution.com", tier: 4, category: "Market Expansion", linkedin: "linkedin.com/in/vstone-evo" },

  // Tier 5 (Adjacent / Emerging)
  { id: "p027", name: "Wendy Chen", title: "Director of Lottery Innovation", company: "Scientific Games", domain: "scientificgames.com", tier: 5, category: "Product Owners", linkedin: "linkedin.com/in/wchen-sg" },
  { id: "p028", name: "Xavier Jones", title: "VP Tribal Gaming", company: "San Manuel Band", domain: "sanmanuel-nsn.gov", tier: 5, category: "Market Expansion", linkedin: "linkedin.com/in/xjones-sm" },
  { id: "p029", name: "Yvonne Silva", title: "Head of Interactive Media", company: "The Action Network", domain: "actionnetwork.com", tier: 5, category: "SBC Leaders", linkedin: "linkedin.com/in/ysilva-an" },
  { id: "p030", name: "Zack Martin", title: "VP Affiliate Marketing", company: "Better Collective", domain: "bettercollective.com", tier: 5, category: "VPs", linkedin: "linkedin.com/in/zmartin-bc" },
  { id: "p031", name: "Adam King", title: "Director B2B Channels", company: "Gambling.com", domain: "gambling.com", tier: 5, category: "Operators", linkedin: "linkedin.com/in/aking-gcom" },
  { id: "p032", name: "Bethany Torres", title: "Head of Global Expansion", company: "Betsson Group", domain: "betsson.com", tier: 5, category: "Market Expansion", linkedin: "linkedin.com/in/btorres-betsson" }
];
