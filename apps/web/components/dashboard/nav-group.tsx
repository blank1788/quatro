"use client";
import { IconChevronRight } from "@tabler/icons-react";
import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { SidebarNavGroup, SidebarNavItem } from "@/components/dashboard/app-shared";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

export function NavGroup({ label, items }: SidebarNavGroup) {
  const pathname = usePathname();

  const isActive = (path?: string) => {
    if (!path) {
      return false;
    }

    return pathname === path || pathname.startsWith(`${path}/`);
  };
  const hasActiveChild = (item: SidebarNavItem) => item.subItems?.some((subItem) => isActive(subItem.path)) ?? false;
  return (
    <SidebarGroup>
      {label && <SidebarGroupLabel>{label}</SidebarGroupLabel>}
      <SidebarMenu>
        {items.map((item) => (
          <Collapsible
            defaultOpen={hasActiveChild(item)}
            key={`${item.title}-${pathname}`}
            render={<SidebarMenuItem />}
          >
            {item.subItems?.length ? (
              <>
                <CollapsibleTrigger
                  render={
                    <SidebarMenuButton className="group/trigger" isActive={isActive(item.path)} tooltip={item.title}>
                      {item.icon}
                      <span>{item.title}</span>
                      <IconChevronRight className="ml-auto transition-transform duration-200 group-data-panel-open/trigger:rotate-90" />
                    </SidebarMenuButton>
                  }
                />
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {item.subItems?.map((subItem) => (
                      <SidebarMenuSubItem key={subItem.title}>
                        <SidebarMenuSubButton
                          isActive={isActive(subItem.path)}
                          render={
                            <Link href={subItem.path as Route}>
                              {subItem.icon}
                              <span>{subItem.title}</span>
                            </Link>
                          }
                        />
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </>
            ) : (
              <SidebarMenuButton
                isActive={isActive(item.path)}
                render={
                  <Link href={item.path as Route}>
                    {item.icon}
                    <span>{item.title}</span>
                  </Link>
                }
                tooltip={item.title}
              />
            )}
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
