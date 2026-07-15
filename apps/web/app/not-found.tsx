import type { Metadata } from "next";
import { NotFound } from "@/components/errors/not-found";

export function generateMetadata(): Metadata {
  return { title: "Not Found" };
}

export default function NotFoundPage() {
  return <NotFound />;
}
