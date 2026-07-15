"use client";
import { IconHome, IconLogin } from "@tabler/icons-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";

export function Unauthorized() {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
      <Empty>
        <EmptyHeader>
          <EmptyTitle className="mask-b-from-20% mask-b-to-80% font-extrabold text-9xl">401</EmptyTitle>
          <EmptyDescription className="-mt-8 text-nowrap text-foreground/80">
            You must be logged in <br />
            to access this page.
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
            <Button
              nativeButton={false}
              render={
                <Link href="/login">
                  <IconLogin /> Login
                </Link>
              }
              variant="outline"
            />
          </div>
        </EmptyContent>
      </Empty>
    </div>
  );
}
