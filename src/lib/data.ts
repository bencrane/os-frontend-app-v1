import { format, subDays, subHours, subMinutes } from "date-fns";

// Base Date References
const now = new Date();

export const activities = [
  {
    id: "act-1",
    type: "call",
    timestamp: subMinutes(now, 14).toISOString(),
    description: "Jordan K. connected with VP of Purchasing at Meridian Distributors. Callback scheduled Friday 2pm.",
  },
  {
    id: "act-2",
    type: "email",
    timestamp: subMinutes(now, 18).toISOString(),
    description: "Reply received from Sara Chen, Category Manager at Atlas Beverage Group. Marked INTERESTED.",
  },
  {
    id: "act-3",
    type: "mail",
    timestamp: subMinutes(now, 31).toISOString(),
    description: "Mail piece delivered to Northline Supply, confirmed via USPS scan. QR code not yet scanned.",
  },
  {
    id: "act-4",
    type: "signal",
    timestamp: subMinutes(now, 48).toISOString(),
    description: "New signal: Wholesale distribution license filed in Florida. Matched to audience segment WS-Southeast.",
  },
  {
    id: "act-5",
    type: "meeting",
    timestamp: subMinutes(now, 61).toISOString(),
    description: "Meeting confirmed: Carlos Vega, Portfolio Manager at Empire Spirits. Thursday 3pm ET.",
  },
  {
    id: "act-6",
    type: "system",
    timestamp: subMinutes(now, 76).toISOString(),
    description: "Inbox node ws-04@outbound-cayeya.com warmup score dropped to 72. Rotation queued.",
  },
  {
    id: "act-7",
    type: "linkedin",
    timestamp: subMinutes(now, 92).toISOString(),
    description: "LinkedIn sequence step 2 executed for 45 profiles in segment 'Factoring - Mid-Market'.",
  },
  {
    id: "act-8",
    type: "call",
    timestamp: subMinutes(now, 105).toISOString(),
    description: "Live transfer initiated to AE: David M. from Tri-State Logistics.",
  },
  {
    id: "act-9",
    type: "mail",
    timestamp: subMinutes(now, 140).toISOString(),
    description: "QR code scanned by recipient at Gulf Coast Distributors. Email follow-up triggered.",
  },
  {
    id: "act-10",
    type: "signal",
    timestamp: subMinutes(now, 185).toISOString(),
    description: "New signal: 14+ Power Units added to MC# 883921. Matched to Insurance sequence.",
  },
  {
    id: "act-11",
    type: "email",
    timestamp: subHours(now, 3).toISOString(),
    description: "Sequence 'Meridian SaaS — Series B Pipeline' step 3 dispatched to 120 contacts.",
  },
  {
    id: "act-12",
    type: "meeting",
    timestamp: subHours(now, 4).toISOString(),
    description: "Meeting completed: Sarah Jenkins, VP Ops at Nexus Logistics. Moving to demo stage.",
  },
  {
    id: "act-13",
    type: "system",
    timestamp: subHours(now, 5).toISOString(),
    description: "Data enrichment complete for 'Florida New Wholesale Licenses'. 312 contacts mapped.",
  },
  {
    id: "act-14",
    type: "call",
    timestamp: subHours(now, 6).toISOString(),
    description: "Voicemail dropped for 18 contacts in 'Mid-Market Spirits Distributors — NY/NJ'.",
  },
  {
    id: "act-15",
    type: "email",
    timestamp: subHours(now, 7).toISOString(),
    description: "Reply from Jason R. at Rivertech. Marked NOT_NOW. Snoozed for 90 days.",
  }
];

export const audiences = [
  {
    id: "aud-1",
    name: "Florida New Wholesale Licenses — Q1 2026",
    contacts: 312,
    description: "Distributors who received new wholesale licenses in FL since January",
    vertical: "Wine & Spirits",
    status: "READY",
    lastEnriched: subDays(now, 1).toISOString(),
  },
  {
    id: "aud-2",
    name: "New MC Authority — 14+ Power Units",
    contacts: 1204,
    description: "Carriers granted new authority with 14+ trucks, no insurance filing detected",
    vertical: "Insurance",
    status: "DEPLOYED",
    lastEnriched: subHours(now, 12).toISOString(),
  },
  {
    id: "aud-3",
    name: "DOD Contract Awardees — First-Time",
    contacts: 489,
    description: "Companies receiving their first federal contract via SAM.gov in the last 90 days",
    vertical: "Factoring",
    status: "READY",
    lastEnriched: subDays(now, 2).toISOString(),
  },
  {
    id: "aud-4",
    name: "Series B Closed — No Data Infra Hire Yet",
    contacts: 267,
    description: "Companies that closed Series B in last 6 months with no data engineer on LinkedIn",
    vertical: "SaaS",
    status: "READY",
    lastEnriched: subDays(now, 1).toISOString(),
  },
  {
    id: "aud-5",
    name: "Mid-Market Spirits Distributors — NY/NJ",
    contacts: 634,
    description: "Category managers and supplier relations directors at distributors with 50-500 employees",
    vertical: "Wine & Spirits",
    status: "DEPLOYED",
    lastEnriched: subHours(now, 18).toISOString(),
  },
  {
    id: "aud-6",
    name: "Carriers — Insurance Lapse 30 Day Window",
    contacts: 892,
    description: "Active carriers whose BIPD coverage lapsed with no replacement filing",
    vertical: "Insurance",
    status: "DEPLOYED",
    lastEnriched: subHours(now, 4).toISOString(),
  },
  {
    id: "aud-7",
    name: "Growth VP Changes — Logistics",
    contacts: 145,
    description: "Newly hired VPs of Logistics or Supply Chain at Enterprise retailers",
    vertical: "SaaS",
    status: "EXHAUSTED",
    lastEnriched: subDays(now, 14).toISOString(),
  },
  {
    id: "aud-8",
    name: "Top 100 Factoring Targets — Q2",
    contacts: 388,
    description: "High-volume carriers matching ICP for factoring with active liens over 12mo old",
    vertical: "Factoring",
    status: "READY",
    lastEnriched: subHours(now, 6).toISOString(),
  }
];

export const campaigns = [
  {
    id: "camp-1",
    name: "Cayeya Distribution — Southeast Push",
    vertical: "Wine & Spirits",
    audience: "Florida New Wholesale Licenses — Q1 2026",
    channels: ["email", "phone", "mail"],
    metrics: {
      contacted: 1042,
      opens: 840,
      replies: 112,
      callsMade: 540,
      callsConnected: 45,
      mailSent: 250,
      mailDelivered: 241,
      meetings: 18
    },
    status: "ACTIVE"
  },
  {
    id: "camp-2",
    name: "License to Haul — TX New Authority",
    vertical: "Insurance",
    audience: "New MC Authority — 14+ Power Units",
    channels: ["mail", "phone"],
    metrics: {
      contacted: 890,
      opens: 0,
      replies: 0,
      callsMade: 1800,
      callsConnected: 120,
      mailSent: 890,
      mailDelivered: 812,
      meetings: 24
    },
    status: "ACTIVE"
  },
  {
    id: "camp-3",
    name: "Q1 Federal Awardees — Factoring Outreach",
    vertical: "Factoring",
    audience: "DOD Contract Awardees — First-Time",
    channels: ["email", "phone"],
    metrics: {
      contacted: 489,
      opens: 310,
      replies: 42,
      callsMade: 210,
      callsConnected: 18,
      mailSent: 0,
      mailDelivered: 0,
      meetings: 9
    },
    status: "ACTIVE"
  },
  {
    id: "camp-4",
    name: "Meridian SaaS — Series B Pipeline",
    vertical: "SaaS",
    audience: "Series B Closed — No Data Infra Hire Yet",
    channels: ["email", "linkedin"],
    metrics: {
      contacted: 267,
      opens: 214,
      replies: 38,
      callsMade: 0,
      callsConnected: 0,
      mailSent: 0,
      mailDelivered: 0,
      meetings: 5
    },
    status: "PAUSED"
  },
  {
    id: "camp-5",
    name: "Chica Chida — Northeast Distributors",
    vertical: "Wine & Spirits",
    audience: "Mid-Market Spirits Distributors — NY/NJ",
    channels: ["email", "phone"],
    metrics: {
      contacted: 1450,
      opens: 1120,
      replies: 184,
      callsMade: 940,
      callsConnected: 82,
      mailSent: 0,
      mailDelivered: 0,
      meetings: 31
    },
    status: "COMPLETED"
  }
];

export const signals = [
  { id: "sig-1", timestamp: subMinutes(now, 12).toISOString(), source: "FMCSA", type: "AUTHORITY_GRANTED", description: "MC# 982110 authorized for interstate operations. 18 power units.", audience: "New MC Authority — 14+ Power Units", action: "OUTREACH_TRIGGERED", vertical: "Insurance" },
  { id: "sig-2", timestamp: subMinutes(now, 28).toISOString(), source: "LIQUOR_BOARD", type: "LICENSE_ISSUED", description: "Wholesale tier 1 license issued to Gulf Stream Bev.", audience: "Florida New Wholesale Licenses", action: "OUTREACH_TRIGGERED", vertical: "Wine & Spirits" },
  { id: "sig-3", timestamp: subMinutes(now, 45).toISOString(), source: "LINKEDIN", type: "JOB_POSTED", description: "Vectra AI posted 'Lead Data Engineer' position.", audience: "Series B Closed", action: "QUEUED", vertical: "SaaS" },
  { id: "sig-4", timestamp: subHours(now, 1).toISOString(), source: "SAM_GOV", type: "CONTRACT_AWARD", description: "Defense Logistics Agency awarded $1.4M to APEX Manufacturing.", audience: "DOD Contract Awardees", action: "OUTREACH_TRIGGERED", vertical: "Factoring" },
  { id: "sig-5", timestamp: subHours(now, 2).toISOString(), source: "FMCSA", type: "INS_LAPSE", description: "BIPD insurance lapsed for MC# 445210 without replacement.", audience: "Carriers — Insurance Lapse", action: "QUEUED", vertical: "Insurance" },
  { id: "sig-6", timestamp: subHours(now, 3).toISOString(), source: "CRUNCHBASE", type: "FUNDING_ROUND", description: "Ozone Networks closed $18M Series B led by Sequoia.", audience: "Series B Closed", action: "OUTREACH_TRIGGERED", vertical: "SaaS" },
  { id: "sig-7", timestamp: subHours(now, 4).toISOString(), source: "LIQUOR_BOARD", type: "BRAND_REGISTRATION", description: "Empire Merchants registered 4 new Tequila labels.", audience: "Mid-Market Spirits", action: "UNMATCHED", vertical: "Wine & Spirits" },
  { id: "sig-8", timestamp: subHours(now, 6).toISOString(), source: "LINKEDIN", type: "TITLE_CHANGE", description: "Michael T. promoted to VP of Supply Chain at Target.", audience: "Growth VP Changes", action: "OUTREACH_TRIGGERED", vertical: "SaaS" },
  { id: "sig-9", timestamp: subHours(now, 8).toISOString(), source: "FMCSA", type: "AUTHORITY_GRANTED", description: "MC# 982188 authorized for interstate operations. 22 power units.", audience: "New MC Authority — 14+ Power Units", action: "OUTREACH_TRIGGERED", vertical: "Insurance" },
  { id: "sig-10", timestamp: subHours(now, 9).toISOString(), source: "SAM_GOV", type: "CONTRACT_AWARD", description: "FEMA awarded $820k disaster relief contract to NextGen Supply.", audience: "DOD Contract Awardees", action: "OUTREACH_TRIGGERED", vertical: "Factoring" },
  { id: "sig-11", timestamp: subHours(now, 11).toISOString(), source: "LIQUOR_BOARD", type: "LICENSE_ISSUED", description: "Distributor license approved for Sunbelt Spirits LLC.", audience: "Florida New Wholesale Licenses", action: "QUEUED", vertical: "Wine & Spirits" },
  { id: "sig-12", timestamp: subHours(now, 14).toISOString(), source: "UCC_FILING", type: "LIEN_FILED", description: "New UCC lien filed against Star Trucking by Apex Factoring.", audience: "Top 100 Factoring Targets", action: "QUEUED", vertical: "Factoring" },
  { id: "sig-13", timestamp: subHours(now, 16).toISOString(), source: "LINKEDIN", type: "JOB_POSTED", description: "DataStax posted 'Director of Infrastructure'.", audience: "Series B Closed", action: "UNMATCHED", vertical: "SaaS" },
  { id: "sig-14", timestamp: subHours(now, 18).toISOString(), source: "FMCSA", type: "INS_LAPSE", description: "Cargo insurance lapsed for MC# 771239.", audience: "Carriers — Insurance Lapse", action: "OUTREACH_TRIGGERED", vertical: "Insurance" },
  { id: "sig-15", timestamp: subHours(now, 22).toISOString(), source: "LIQUOR_BOARD", type: "LICENSE_ISSUED", description: "Wholesale license approved for Vintner Select GA.", audience: "Florida New Wholesale Licenses", action: "UNMATCHED", vertical: "Wine & Spirits" },
  { id: "sig-16", timestamp: subDays(now, 1).toISOString(), source: "SAM_GOV", type: "CONTRACT_AWARD", description: "VA awarded $2.1M medical supply contract to Helios Health.", audience: "DOD Contract Awardees", action: "OUTREACH_TRIGGERED", vertical: "Factoring" },
  { id: "sig-17", timestamp: subDays(now, 1).toISOString(), source: "CRUNCHBASE", type: "FUNDING_ROUND", description: "Kira Systems closed $24M Series B.", audience: "Series B Closed", action: "QUEUED", vertical: "SaaS" },
  { id: "sig-18", timestamp: subDays(now, 1).toISOString(), source: "FMCSA", type: "AUTHORITY_GRANTED", description: "MC# 982301 authorized. 15 power units.", audience: "New MC Authority — 14+ Power Units", action: "OUTREACH_TRIGGERED", vertical: "Insurance" },
  { id: "sig-19", timestamp: subDays(now, 1).toISOString(), source: "LIQUOR_BOARD", type: "BRAND_REGISTRATION", description: "Southern Glazer's registered 12 new Mezcal SKUs.", audience: "Mid-Market Spirits", action: "OUTREACH_TRIGGERED", vertical: "Wine & Spirits" },
  { id: "sig-20", timestamp: subDays(now, 2).toISOString(), source: "UCC_FILING", type: "LIEN_RELEASED", description: "UCC lien released for Swift Transport LLC.", audience: "Top 100 Factoring Targets", action: "OUTREACH_TRIGGERED", vertical: "Factoring" },
];

export const inbox = [
  { id: "msg-1", name: "Sara Chen", title: "Category Manager", company: "Atlas Beverage Group", channel: "Email", campaign: "Cayeya Distribution", snippet: "Thanks for reaching out. We're actually looking to add a new tequila to our portfolio. Can we set up a call next week?", time: subMinutes(now, 18).toISOString(), status: "INTERESTED" },
  { id: "msg-2", name: "Carlos Vega", title: "Portfolio Manager", company: "Empire Spirits", channel: "Email", campaign: "Cayeya Distribution", snippet: "Sounds good. Thursday at 3pm ET works. Send the invite.", time: subMinutes(now, 61).toISOString(), status: "MEETING_BOOKED" },
  { id: "msg-3", name: "David M.", title: "Owner", company: "Tri-State Logistics", channel: "Phone", campaign: "License to Haul", snippet: "[Call Note] Prospect picked up. Needs liability coverage by end of month. Confirmed live transfer to AE.", time: subMinutes(now, 105).toISOString(), status: "MEETING_BOOKED" },
  { id: "msg-4", name: "Jason R.", title: "VP Engineering", company: "Rivertech", channel: "LinkedIn", campaign: "Meridian SaaS", snippet: "Not the right time but circle back in Q3 when we do our annual review.", time: subHours(now, 7).toISOString(), status: "NOT_NOW" },
  { id: "msg-5", name: "Amanda Lewis", title: "Director of Government Contracting", company: "Helios Health", channel: "Email", campaign: "Q1 Federal Awardees", snippet: "Forwarded to our CFO. She handles invoice factoring and supplier payments.", time: subHours(now, 10).toISOString(), status: "NEW" },
  { id: "msg-6", name: "Tom Higgins", title: "Fleet Manager", company: "Higgins Transport", channel: "Phone", campaign: "Carriers — Insurance Lapse", snippet: "[Call Note] Very annoyed. Already renewed with previous broker. Do not call again.", time: subHours(now, 14).toISOString(), status: "UNSUBSCRIBED" },
  { id: "msg-7", name: "Elena Rostova", title: "Supply Chain Solutions", company: "Nexus Logistics", channel: "Email", campaign: "Growth VP Changes", snippet: "We just signed with another vendor but I'd be open to hearing about the routing optimization features.", time: subDays(now, 1).toISOString(), status: "INTERESTED" },
  { id: "msg-8", name: "Marcus Johnson", title: "Supplier Relations", company: "Sunbelt Spirits LLC", channel: "Email", campaign: "Mid-Market Spirits", snippet: "Who handles your warehousing in the Southeast?", time: subDays(now, 1).toISOString(), status: "NEW" },
  { id: "msg-9", name: "Robert Chen", title: "Operations", company: "NextGen Supply", channel: "LinkedIn", campaign: "Q1 Federal Awardees", snippet: "Yes, we need working capital immediately to fulfill the FEMA order. Can someone call me today?", time: subDays(now, 2).toISOString(), status: "INTERESTED" },
  { id: "msg-10", name: "Diana Prince", title: "VP Purchasing", company: "Vintner Select", channel: "Email", campaign: "Cayeya Distribution", snippet: "Please remove me from your list.", time: subDays(now, 2).toISOString(), status: "UNSUBSCRIBED" },
  { id: "msg-11", name: "Greg House", title: "CEO", company: "Medical Logistics", channel: "Phone", campaign: "License to Haul", snippet: "[Voicemail returned] 'Hey this is Greg returning your call. What rates are you seeing for 18 units?'", time: subDays(now, 2).toISOString(), status: "NEW" },
  { id: "msg-12", name: "Jessica Day", title: "Data Platform Lead", company: "Ozone Networks", channel: "Email", campaign: "Meridian SaaS", snippet: "I'm the right person. Send over the one-pager on the Snowflake integration.", time: subDays(now, 3).toISOString(), status: "INTERESTED" },
  { id: "msg-13", name: "Nick Miller", title: "Owner", company: "Miller Trucking", channel: "Phone", campaign: "Top 100 Factoring Targets", snippet: "[Call Note] Wants to get out of current factoring contract. Setup meeting for Tuesday.", time: subDays(now, 3).toISOString(), status: "MEETING_BOOKED" },
  { id: "msg-14", name: "Winston B.", title: "Buyer", company: "Gulf Stream Bev", channel: "Email", campaign: "Florida New Wholesale", snippet: "Can we get samples sent to our Tampa office?", time: subDays(now, 4).toISOString(), status: "INTERESTED" },
  { id: "msg-15", name: "Schmidt", title: "Marketing Director", company: "Assoc Brands", channel: "LinkedIn", campaign: "Chica Chida", snippet: "Not handling spirits anymore. Try contacting Cece.", time: subDays(now, 4).toISOString(), status: "NEW" },
];

export const meetings = [
  { id: "mtm-1", date: subMinutes(now, 61).toISOString(), name: "Carlos Vega", title: "Portfolio Manager", company: "Empire Spirits", vertical: "Wine & Spirits", signal: "BRAND_REGISTRATION", channel: "Email (Step 3)", status: "CONFIRMED" },
  { id: "mtm-2", date: subMinutes(now, 105).toISOString(), name: "David M.", title: "Owner", company: "Tri-State Logistics", vertical: "Insurance", signal: "AUTHORITY_GRANTED", channel: "Phone (Live Transfer)", status: "CONFIRMED" },
  { id: "mtm-3", date: subHours(now, 4).toISOString(), name: "Sarah Jenkins", title: "VP Ops", company: "Nexus Logistics", vertical: "SaaS", signal: "TITLE_CHANGE", channel: "LinkedIn (Step 2)", status: "COMPLETED" },
  { id: "mtm-4", date: subDays(now, 1).toISOString(), name: "Robert Chen", title: "Operations Director", company: "NextGen Supply", vertical: "Factoring", signal: "CONTRACT_AWARD", channel: "Email (Step 1)", status: "CONFIRMED" },
  { id: "mtm-5", date: subDays(now, 2).toISOString(), name: "Jessica Day", title: "Data Platform Lead", company: "Ozone Networks", vertical: "SaaS", signal: "FUNDING_ROUND", channel: "Email (Step 3)", status: "COMPLETED" },
  { id: "mtm-6", date: subDays(now, 2).toISOString(), name: "Nick Miller", title: "Owner", company: "Miller Trucking", vertical: "Factoring", signal: "LIEN_RELEASED", channel: "Phone (Cold Call)", status: "CONFIRMED" },
  { id: "mtm-7", date: subDays(now, 3).toISOString(), name: "Amanda Lewis", title: "Dir. Gov Contracting", company: "Helios Health", vertical: "Factoring", signal: "CONTRACT_AWARD", channel: "Email (Step 2)", status: "RESCHEDULED" },
  { id: "mtm-8", date: subDays(now, 5).toISOString(), name: "Greg House", title: "CEO", company: "Medical Logistics", vertical: "Insurance", signal: "AUTHORITY_GRANTED", channel: "Phone (Follow-up)", status: "COMPLETED" },
  { id: "mtm-9", date: subDays(now, 7).toISOString(), name: "Winston B.", title: "Buyer", company: "Gulf Stream Bev", vertical: "Wine & Spirits", signal: "LICENSE_ISSUED", channel: "Email (Step 1)", status: "COMPLETED" },
  { id: "mtm-10", date: subDays(now, 9).toISOString(), name: "Elena Rostova", title: "Supply Chain", company: "Nexus Logistics", vertical: "SaaS", signal: "TITLE_CHANGE", channel: "LinkedIn", status: "NO_SHOW" },
  { id: "mtm-11", date: subDays(now, 12).toISOString(), name: "Michael T.", title: "VP Supply Chain", company: "Target Co", vertical: "SaaS", signal: "TITLE_CHANGE", channel: "Email (Step 4)", status: "COMPLETED" },
  { id: "mtm-12", date: subDays(now, 14).toISOString(), name: "Marcus Johnson", title: "Supplier Relations", company: "Sunbelt Spirits LLC", vertical: "Wine & Spirits", signal: "LICENSE_ISSUED", channel: "Email (Step 2)", status: "COMPLETED" },
  { id: "mtm-13", date: subDays(now, 16).toISOString(), name: "Tom Higgins", title: "Fleet Manager", company: "Higgins Transport", vertical: "Insurance", signal: "INS_LAPSE", channel: "Phone", status: "NO_SHOW" },
  { id: "mtm-14", date: subDays(now, 20).toISOString(), name: "Sara Chen", title: "Category Manager", company: "Atlas Beverage Group", vertical: "Wine & Spirits", signal: "BRAND_REGISTRATION", channel: "Email (Step 5)", status: "COMPLETED" },
  { id: "mtm-15", date: subDays(now, 25).toISOString(), name: "Jason R.", title: "VP Engineering", company: "Rivertech", vertical: "SaaS", signal: "FUNDING_ROUND", channel: "LinkedIn", status: "COMPLETED" },
];

export const directMail = [
  { id: "dm-1", name: "David M.", company: "Tri-State Logistics", campaign: "License to Haul", type: "Letter", sent: subDays(now, 5).toISOString(), deliveryStatus: "DELIVERED", qrScanned: "SCANNED", qrTime: subMinutes(now, 140).toISOString(), action: "Email follow-up sent" },
  { id: "dm-2", name: "Greg House", company: "Medical Logistics", campaign: "License to Haul", type: "Letter", sent: subDays(now, 8).toISOString(), deliveryStatus: "DELIVERED", qrScanned: "SCANNED", qrTime: subDays(now, 4).toISOString(), action: "Call scheduled day 3 post-delivery" },
  { id: "dm-3", name: "Winston B.", company: "Gulf Stream Bev", campaign: "Cayeya Distribution", type: "Tasting Kit", sent: subDays(now, 6).toISOString(), deliveryStatus: "IN_TRANSIT", qrScanned: "NOT_SCANNED", qrTime: null, action: "Awaiting delivery confirmation" },
  { id: "dm-4", name: "Sara Chen", company: "Atlas Beverage Group", campaign: "Cayeya Distribution", type: "Tasting Kit", sent: subDays(now, 12).toISOString(), deliveryStatus: "DELIVERED", qrScanned: "SCANNED", qrTime: subDays(now, 7).toISOString(), action: "Call scheduled day 1 post-delivery" },
  { id: "dm-5", name: "Tom Higgins", company: "Higgins Transport", campaign: "License to Haul", type: "Letter", sent: subDays(now, 15).toISOString(), deliveryStatus: "RETURNED", qrScanned: "NOT_SCANNED", qrTime: null, action: "Address appended from secondary DB" },
  { id: "dm-6", name: "Nick Miller", company: "Miller Trucking", campaign: "License to Haul", type: "Postcard", sent: subDays(now, 2).toISOString(), deliveryStatus: "IN_TRANSIT", qrScanned: "NOT_SCANNED", qrTime: null, action: "Awaiting delivery confirmation" },
  { id: "dm-7", name: "Elena Rostova", company: "Nexus Logistics", campaign: "Chica Chida", type: "Tasting Kit", sent: subDays(now, 18).toISOString(), deliveryStatus: "DELIVERED", qrScanned: "NOT_SCANNED", qrTime: null, action: "Email follow-up sent" },
  { id: "dm-8", name: "Carlos Vega", company: "Empire Spirits", campaign: "Cayeya Distribution", type: "Tasting Kit", sent: subDays(now, 5).toISOString(), deliveryStatus: "DELIVERED", qrScanned: "SCANNED", qrTime: subDays(now, 1).toISOString(), action: "Call scheduled day 1 post-delivery" },
  { id: "dm-9", name: "Marcus Johnson", company: "Sunbelt Spirits LLC", campaign: "Cayeya Distribution", type: "Postcard", sent: subDays(now, 3).toISOString(), deliveryStatus: "IN_TRANSIT", qrScanned: "NOT_SCANNED", qrTime: null, action: "Awaiting delivery confirmation" },
  { id: "dm-10", name: "Diana Prince", company: "Vintner Select", campaign: "Cayeya Distribution", type: "Tasting Kit", sent: subDays(now, 10).toISOString(), deliveryStatus: "DELIVERED", qrScanned: "NOT_SCANNED", qrTime: null, action: "Email follow-up sent" },
  { id: "dm-11", name: "Robert Chen", company: "NextGen Supply", campaign: "Q1 Federal Awardees", type: "Letter", sent: subDays(now, 4).toISOString(), deliveryStatus: "IN_TRANSIT", qrScanned: "NOT_SCANNED", qrTime: null, action: "Awaiting delivery confirmation" },
  { id: "dm-12", name: "Amanda Lewis", company: "Helios Health", campaign: "Q1 Federal Awardees", type: "Letter", sent: subDays(now, 7).toISOString(), deliveryStatus: "DELIVERED", qrScanned: "SCANNED", qrTime: subDays(now, 2).toISOString(), action: "Call scheduled day 3 post-delivery" },
  { id: "dm-13", name: "Michael T.", company: "Target Co", campaign: "Meridian SaaS", type: "Branded Collateral", sent: subDays(now, 20).toISOString(), deliveryStatus: "DELIVERED", qrScanned: "SCANNED", qrTime: subDays(now, 16).toISOString(), action: "Email follow-up sent" },
  { id: "dm-14", name: "Jason R.", company: "Rivertech", campaign: "Meridian SaaS", type: "Branded Collateral", sent: subDays(now, 25).toISOString(), deliveryStatus: "DELIVERED", qrScanned: "NOT_SCANNED", qrTime: null, action: "Call scheduled day 5 post-delivery" },
  { id: "dm-15", name: "Jessica Day", company: "Ozone Networks", campaign: "Meridian SaaS", type: "Postcard", sent: subDays(now, 14).toISOString(), deliveryStatus: "RETURNED", qrScanned: "NOT_SCANNED", qrTime: null, action: "Address appended from secondary DB" },
];
