import type { Metadata } from "next";
import { PageHeader } from "@/components/dashboard/page-header";

export function generateMetadata(): Metadata {
  return { title: "Overview" };
}

export default function OverviewPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        description="A centralized dashboard for tracking performance and activity across your workspace."
        title="Overview"
      />
      {/* <PageStats stats={stats} /> */}
    </div>
  );
}
