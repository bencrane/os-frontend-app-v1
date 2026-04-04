"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Activity, 
  Users, 
  Send, 
  Inbox, 
  Calendar, 
  Mailbox,
  Radio,
  LogOut,
  Target
} from "lucide-react";
import { 
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider
} from "@/components/ui/tooltip";

const navItems = [
  { name: "Command Center", href: "/", icon: Activity },
  { name: "Prospect Intel", href: "/prospect-intelligence", icon: Target },
  { name: "Audiences", href: "/audiences", icon: Users },
  { name: "Campaigns", href: "/campaigns", icon: Send },
  { name: "Signal Feed", href: "/signals", icon: Radio },
  { name: "Master Inbox", href: "/inbox", icon: Inbox },
  { name: "Meetings", href: "/meetings", icon: Calendar },
  { name: "Direct Mail", href: "/direct-mail", icon: Mailbox },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-16 h-screen fixed left-0 top-0 border-r border-border bg-sidebar flex flex-col items-center py-4 z-50">
      <div className="mb-8 rotate-90 whitespace-nowrap text-xs font-mono tracking-widest text-muted-foreground w-16 h-16 flex items-center justify-center">
        O // B
      </div>
      
      <TooltipProvider>
        <div className="flex flex-col gap-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            
            return (
              <Tooltip key={item.name}>
                <Link
                  href={item.href}
                  className={`p-3 rounded-md transition-colors relative group ${
                    isActive 
                      ? "text-primary bg-primary/10" 
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  }`}
                  title={item.name}
                >
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full" />
                  )}
                  <Icon className="w-5 h-5" />
                </Link>
              </Tooltip>
            );
          })}
        </div>
      </TooltipProvider>

      <div className="mt-auto flex flex-col gap-4 items-center mb-4">
        <Tooltip>
          <a
            href="/api/sign-out"
            className="p-3 rounded-md transition-colors text-muted-foreground hover:text-red-400 hover:bg-white/5"
            title="Sign Out"
          >
            <LogOut className="w-5 h-5" />
          </a>
        </Tooltip>
        <div className="w-8 h-8 rounded-full bg-border flex items-center justify-center text-xs font-mono text-muted-foreground">
          OP
        </div>
      </div>
    </div>
  );
}
