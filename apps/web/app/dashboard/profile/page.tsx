import type { Metadata } from "next";
import { Profile } from "@/components/dashboard/profile";

export function generateMetadata(): Metadata {
  return { title: "Profile" };
}

export default function ProfilePage() {
  return <Profile />;
}
