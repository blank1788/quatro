import type { Metadata } from "next";
import { Forbidden } from "@/components/errors/forbidden";

export function generateMetadata(): Metadata {
  return { title: "Forbidden" };
}

export default function ForbiddenPage() {
  return <Forbidden />;
}
