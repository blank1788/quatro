"use client";

import { IconLanguage } from "@tabler/icons-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "../ui/button";

interface Props {
  align?: "start" | "center" | "end";
  defaultOpen?: boolean;
}

export default function LanguageDropdown({ defaultOpen, align }: Props) {
  return (
    <DropdownMenu defaultOpen={defaultOpen}>
      <DropdownMenuTrigger
        render={
          <Button size="icon" variant="ghost">
            <IconLanguage />
            <span className="sr-only">Change Language</span>
          </Button>
        }
      />
      <DropdownMenuContent align={align || "end"} className="w-35">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="capitalize">Language • English</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuRadioGroup>
            <DropdownMenuRadioItem value="en">English</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="fa">فارسی</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
