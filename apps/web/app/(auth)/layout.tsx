import { redirect } from "next/navigation";
import { type ReactNode, Suspense } from "react";
import { getCurrentUser } from "@/lib/get-current-user";

export default async function AuthLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();

  if (user) {
    redirect("/dashboard");
  }

  return <Suspense fallback={null}>{children}</Suspense>;
}
