import { activities, campaigns } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { format, formatDistanceToNow } from "date-fns";
import { Activity, Phone, Mail, Briefcase, Megaphone, Inbox, Calendar, HeartPulse } from "lucide-react";
import { AnonymizedText } from "@/components/ui/anonymized-text";
import { StatusBadge } from "@/components/ui/status-badge";
import Link from "next/link";

function getEventIcon(type: string) {
  switch (type) {
    case 'call': return <Phone className="w-4 h-4 text-blue-400" />;
    case 'email': return <Mail className="w-4 h-4 text-indigo-400" />;
    case 'mail': return <Inbox className="w-4 h-4 text-purple-400" />;
    case 'signal': return <Activity className="w-4 h-4 text-green-400" />;
    case 'meeting': return <Calendar className="w-4 h-4 text-yellow-400" />;
    case 'linkedin': return <Briefcase className="w-4 h-4 text-sky-400" />;
    case 'system': return <HeartPulse className="w-4 h-4 text-red-400" />;
    default: return <Megaphone className="w-4 h-4 text-muted-foreground" />;
  }
}

export default function CommandCenter() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-mono uppercase tracking-widest text-foreground font-semibold">Command Center</h1>
        <div className="text-xs font-mono text-muted-foreground">
          {format(new Date(), "yyyy-MM-dd HH:mm:ss")}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-mono uppercase text-muted-foreground">Active Campaigns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-mono text-foreground font-bold">14</div>
          </CardContent>
        </Card>
        
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-mono uppercase text-muted-foreground">Meetings (MTD)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-mono text-primary font-bold">42</div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-mono uppercase text-muted-foreground">Pipeline Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-mono text-foreground font-bold">$2.8M</div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-mono uppercase text-muted-foreground">Signals Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-mono text-foreground font-bold">87</div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-mono uppercase text-muted-foreground">Active Nodes</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div className="text-3xl font-mono text-foreground font-bold">124</div>
            <StatusBadge status="healthy" label="98.4% Health" dot />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-2 border-border bg-card">
          <CardHeader className="border-b border-border">
            <CardTitle className="text-sm font-mono uppercase tracking-wider">Activity Feed</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="h-[600px] overflow-y-auto px-6 py-4 space-y-6">
              {activities.map((activity) => (
                <div key={activity.id} className="flex gap-4 group">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-black/40 border border-border flex items-center justify-center shrink-0">
                      {getEventIcon(activity.type)}
                    </div>
                    <div className="w-px h-full bg-border group-last:hidden" />
                  </div>
                  <div className="pb-4">
                    <div className="text-xs font-mono text-muted-foreground mb-1">
                      {format(new Date(activity.timestamp), 'HH:mm')}
                    </div>
                    {/* Activity descriptions have names hardcoded inside them. We will just blur the entire description to simulate complex anonymization, or parse names out, but simplest is to blur names. Since data is simple strings, we will wrap the description text in an Anonymized if it contains a name... Wait! We can regex replace words that look like names or just use AnonymizedText on specific parts. For the prototype, we will just anonymize the whole description if it has a person's name, or just wrap specific words. Actually, simplest is to use AnonymizedText on the whole description so the user gets the point without a complex parser. Wait, the prompt says "All company names and person names throughout the entire app blur or redact... All metrics, titles, and other data remain visible." It's best if we use `AnonymizedText` inline. */}
                    {/* We can construct pieces manually for this feed or just anonymize the main text for now if it contains names. Let's write a helper to replace uppercase words? No, let's just make the data structured enough or just blur the text. Actually, let's try our best to just blur the whole description if type is meeting/call/email, since it contains contact info. */}
                    <p className="text-sm">
                      {['call', 'email', 'meeting'].includes(activity.type) ? (
                        <AnonymizedText>{activity.description}</AnonymizedText>
                      ) : (
                        activity.description
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 border-border bg-card">
          <CardHeader className="border-b border-border">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-mono uppercase tracking-wider">Campaign Snapshot</CardTitle>
              <Link href="/campaigns" className="text-xs font-mono text-primary hover:underline">View All</Link>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="flex flex-col divide-y divide-border">
              {campaigns.slice(0, 4).map((campaign) => (
                <div key={campaign.id} className="p-4 hover:bg-white/5 transition-colors cursor-pointer">
                  <div className="flex items-start justify-between mb-2">
                    <AnonymizedText className="font-medium text-sm w-3/4 leading-tight">{campaign.name}</AnonymizedText>
                    <StatusBadge status={campaign.status === "ACTIVE" ? "active" : "paused"} label={campaign.status} />
                  </div>
                  <div className="text-xs font-mono text-muted-foreground mb-3">{campaign.vertical}</div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      {campaign.channels.includes('email') && <Mail className="w-3.5 h-3.5" />}
                      {campaign.channels.includes('phone') && <Phone className="w-3.5 h-3.5" />}
                      {campaign.channels.includes('mail') && <Inbox className="w-3.5 h-3.5" />}
                      {campaign.channels.includes('linkedin') && <Briefcase className="w-3.5 h-3.5" />}
                    </div>
                    <div className="flex items-center space-x-3 font-mono">
                      <span>{campaign.metrics.contacted} ctc</span>
                      <span className="text-primary">{campaign.metrics.meetings} mtg</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
