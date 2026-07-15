import type { Metadata } from "next";
import { PageHeader } from "@/components/dashboard/page-header";

export function generateMetadata(): Metadata {
  return { title: "Template" };
}

export default function TemplatePage() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <PageHeader description="The dashboard template page" title="Template" />
    </div>
  );
}
