"use client";
import { IconArrowBack, IconHome } from "@tabler/icons-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";

export function Forbidden() {
  const router = useRouter();
  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
      <Empty>
        <EmptyHeader>
          <EmptyTitle className="mask-b-from-20% mask-b-to-80% font-extrabold text-9xl">403</EmptyTitle>
          <EmptyDescription className="-mt-8 text-nowrap text-foreground/80">
            Currently, you don&apos;t have <br />
            access to this page.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex gap-2">
            <Button
              nativeButton={false}
              render={
                <Link href="/">
                  <IconHome /> Go Home
                </Link>
              }
            />
            <Button onClick={handleBack} variant="outline">
              <IconArrowBack /> Go Back
            </Button>
          </div>
        </EmptyContent>
      </Empty>
    </div>
  );
}
