"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { SessionUser } from "@/lib/session";
import {
  LayoutDashboard,
  Map,
  Bell,
  Settings,
  BarChart3,
  Users,
} from "lucide-react";

interface AppSidebarProps {
  user: SessionUser;
}

const navigation = [
  {
    name: "Dashboard",
    href: "/app/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Livestock",
    href: "/app/livestock",
    icon: Users,
  },
  {
    name: "Map View",
    href: "/app/map",
    icon: Map,
  },
  {
    name: "Alerts",
    href: "/app/alerts",
    icon: Bell,
  },
  {
    name: "Analytics",
    href: "/app/analytics",
    icon: BarChart3,
  },
  {
    name: "Settings",
    href: "/app/settings",
    icon: Settings,
  },
];

export function AppSidebar({ user }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:border-r lg:bg-muted/40">
      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t">
        <div className="text-xs text-muted-foreground">
          <p className="font-medium text-foreground mb-1">Role: {user.role}</p>
          {user.farmId && <p>Farm: {user.farmId}</p>}
        </div>
      </div>
    </aside>
  );
}


