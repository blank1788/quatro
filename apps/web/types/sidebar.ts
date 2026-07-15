import type { Icon } from "@tabler/icons-react";

export interface SidebarSubItem {
  title: string;
  url: string;
}

export interface SidebarItem {
  icon?: Icon;
  isActive?: boolean;
  items?: SidebarSubItem[];
  title: string;
  url?: string;
}

export interface SidebarCategory {
  items: SidebarItem[];
  label: string;
}
