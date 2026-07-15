/** biome-ignore-all lint/style/useConsistentTypeDefinitions: # */

import {
  IconHelp,
  IconLayoutGrid,
  IconMessage,
  IconPlug,
  IconPresentation,
  IconSettings,
  IconTemplate,
  IconUsers,
} from "@tabler/icons-react";
import type { ReactNode } from "react";

export type SidebarAction = "open-settings";

export type SidebarNavItem = {
  title: string;
  path?: string;
  action?: SidebarAction;
  icon?: ReactNode;
  subItems?: SidebarNavItem[];
};

export type SidebarNavGroup = {
  label?: string;
  items: SidebarNavItem[];
};

export const navGroups: SidebarNavGroup[] = [
  {
    items: [
      {
        icon: <IconLayoutGrid />,
        path: "/dashboard/overview",
        title: "Overview",
      },
    ],
  },
  {
    items: [
      {
        icon: <IconPresentation />,
        path: "/dashboard/projects",
        title: "Projects",
      },
    ],
    label: "Main",
  },
  {
    items: [
      {
        icon: <IconMessage />,
        subItems: [
          { path: "#/inbox/unassigned", title: "Unassigned" },
          { path: "#/inbox/assigned", title: "Assigned to me" },
          { path: "#/inbox/closed", title: "Recently closed" },
        ],
        title: "Conversations",
      },
      {
        icon: <IconUsers />,
        path: "#/customers",
        title: "Customers",
      },
      {
        icon: <IconPlug />,
        path: "#/channels",
        title: "Channels",
      },
    ],
    label: "Inbox",
  },
  {
    items: [
      {
        icon: <IconUsers />,
        path: "/dashboard/users",
        title: "Users",
      },
      {
        icon: <IconTemplate />,
        path: "/dashboard/template",
        title: "Page Template",
      },
    ],
    label: "Admin",
  },
];

export const footerNavLinks: SidebarNavItem[] = [
  {
    icon: <IconHelp />,
    path: "/help",
    title: "Get Help",
  },
  {
    action: "open-settings",
    icon: <IconSettings />,
    title: "System Settings",
  },
];

export const navLinks: SidebarNavItem[] = [
  ...navGroups.flatMap((group) =>
    group.items.flatMap((item) => (item.subItems?.length ? [item, ...item.subItems] : [item]))
  ),
  ...footerNavLinks,
];
