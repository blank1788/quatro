import type { Metadata } from "next";
import { Unauthorized } from "@/components/errors/unauthorized";

export function generateMetadata(): Metadata {
  return { title: "Unauthorized" };
}

export default function UnauthorizedPage() {
  return <Unauthorized />;
}
