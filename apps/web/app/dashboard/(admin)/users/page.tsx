import { IconActivity, IconKey, IconShieldCheck, IconUserPlus, IconUsers } from "@tabler/icons-react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { PageHeader } from "@/components/dashboard/page-header";
import PageStats, { type PageStat } from "@/components/dashboard/page-stats";
import { UsersTable } from "@/components/tables/users/users-table";
import { columns } from "@/components/tables/users/users-table-columns";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";

export function generateMetadata(): Metadata {
  return { title: "Users" };
}

const users = await auth.api.listUsers({
  headers: await headers(),
  query: {},
});

const totalUsers = users.total;

const adminUsers = users.users.filter((user) => user.role?.split(",").includes("admin")).length;

const newUsers = users.users.filter((user) => {
  const createdAt = new Date(user.createdAt);
  const now = new Date();

  return createdAt.getMonth() === now.getMonth() && createdAt.getFullYear() === now.getFullYear();
}).length;

const activeUsers = users.users.filter((user) => !user.banned).length;

const stats: PageStat[] = [
  {
    icon: IconUsers,
    secondaryStat: "Registered user accounts",
    title: "Total Users",
    value: totalUsers.toString(),
  },
  {
    icon: IconActivity,
    secondaryStat: "Recently active accounts",
    title: "Active Users",
    value: activeUsers.toString(),
  },
  {
    icon: IconShieldCheck,
    secondaryStat: "Manage users and settings",
    title: "Admin Users",
    value: adminUsers.toString(),
  },
  {
    icon: IconUserPlus,
    secondaryStat: "Recently registered accounts",
    title: "New Users",
    value: newUsers.toString(),
  },
];
export default function UsersPage() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <PageHeader
        actions={
          <>
            <Button>
              <IconUserPlus /> Add/Invite User
            </Button>
            <Button variant="outline">
              <IconKey /> Manage Roles
            </Button>
          </>
        }
        description="View and manage user accounts, access levels, and engagement."
        title="Users"
      />
      <PageStats stats={stats} />
      <UsersTable columns={columns} data={users.users} />
    </div>
  );
}
