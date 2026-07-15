"use client";
import { IconPlus, IconSearch } from "@tabler/icons-react";
import type { Route } from "next";
import Link from "next/link";
import { useState } from "react";
import { footerNavLinks, navGroups } from "@/components/dashboard/app-shared";
import { NavGroup } from "@/components/dashboard/nav-group";
import { Button } from "@/components/ui/button";
import { LogoIcon } from "@/components/ui/logo";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { SettingsSheet } from "./app-settings-sheet";
import { NavUserButton } from "./nav-user";

export function AppSidebar() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  return (
    <>
      <Sidebar collapsible="icon" variant="floating">
        <SidebarHeader className="h-14 justify-center">
          <SidebarMenuButton
            render={
              <Link href="/">
                <LogoIcon />
                <span className="font-medium">Quatro</span>
              </Link>
            }
          />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenuItem className="flex items-center gap-2">
              <SidebarMenuButton
                className="min-w-8 bg-primary text-primary-foreground duration-200 ease-linear hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground"
                tooltip="Quick Create"
              >
                <IconPlus />
                <span>New Project</span>
              </SidebarMenuButton>
              <Button
                aria-label="Search conversations"
                className="size-8 group-data-[collapsible=icon]:opacity-0"
                size="icon"
                variant="outline"
              >
                <IconSearch />
                <span className="sr-only">Search conversations</span>
              </Button>
            </SidebarMenuItem>
          </SidebarGroup>
          {navGroups.map((group, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: #
            <NavGroup key={`sidebar-group-${index}`} {...group} />
          ))}
          <SidebarGroup className="mt-auto">
            <SidebarGroupContent>
              <SidebarMenu>
                {footerNavLinks.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    {item.action === "open-settings" ? (
                      <SidebarMenuButton
                        className="text-muted-foreground"
                        onClick={() => {
                          setSettingsOpen(true);
                        }}
                        size="sm"
                      >
                        {item.icon}
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    ) : (
                      <SidebarMenuButton
                        className="text-muted-foreground"
                        isActive={item.isActive}
                        render={
                          <Link href={item.path as Route}>
                            {item.icon}
                            <span>{item.title}</span>
                          </Link>
                        }
                        size="sm"
                      />
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <NavUserButton />
        </SidebarFooter>
      </Sidebar>
      <SettingsSheet onOpenChange={setSettingsOpen} open={settingsOpen} />
    </>
  );
}
