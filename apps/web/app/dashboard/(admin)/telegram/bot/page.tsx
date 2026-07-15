import { IconRefresh, IconWorld, IconWorldCancel } from "@tabler/icons-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";

export function generateMetadata(): Metadata {
  return { title: "Telegram Bot" };
}

export default function TelegramBotPage() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <PageHeader
        actions={
          <>
            <Button>
              <IconWorld /> Start
            </Button>
            <Button variant="destructive">
              <IconWorldCancel /> Stop
            </Button>
            <Button variant="outline">
              <IconRefresh /> Restart
            </Button>
          </>
        }
        description="The dashboard template page"
        title="Quatro Bot"
      />
    </div>
  );
}
