import { unauthorized } from "next/navigation";
import { AppShell } from "@/components/dashboard/app-shell";
import { UserProvider } from "@/components/providers/user-provider";
import { getCurrentUser } from "@/lib/get-current-user";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  if (!user) {
    unauthorized();
  }

  return (
    <UserProvider user={user}>
      <AppShell>{children}</AppShell>
    </UserProvider>
  );
}
