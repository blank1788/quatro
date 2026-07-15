"use client";

import { IconBell, IconSend } from "@tabler/icons-react";
import AppBreadcrumbs from "@/components/dashboard/app-breadcrumbs";
import { CustomSidebarTrigger } from "@/components/dashboard/custom-sidebar-trigger";
import { NavUserAvatar } from "@/components/dashboard/nav-user";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export function AppHeader() {
  return (
    <header
      className={cn(
        "sticky z-50 m-2 flex h-16 shrink-0 items-center justify-between gap-2 rounded-lg bg-sidebar px-4 text-sidebar-foreground shadow-sm ring-1 ring-sidebar-border backdrop-blur-sm transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-6"
      )}
    >
      <div className="flex items-center gap-3">
        <CustomSidebarTrigger />
        <Separator className="mr-2 h-4 data-[orientation=vertical]:self-center" orientation="vertical" />
        <AppBreadcrumbs />
      </div>
      <div className="flex items-center gap-3">
        <Button size="icon-sm" variant="ghost">
          <IconSend />
        </Button>
        <Button aria-label="Notifications" size="icon-sm" variant="ghost">
          <IconBell />
        </Button>
        <Separator className="h-4 data-[orientation=vertical]:self-center" orientation="vertical" />
        <NavUserAvatar />
      </div>
    </header>
  );
}
