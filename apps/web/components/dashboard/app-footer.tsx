import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandX,
  IconCopyright,
  IconHeart,
} from "@tabler/icons-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function AppFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return (
    <footer
      className={cn(
        "flex items-center justify-between gap-3 px-4 py-3 text-muted-foreground max-sm:flex-col sm:gap-6 sm:px-6 md:max-lg:flex-col",
        className
      )}
      {...props}
    >
      <p className="flex items-center gap-1 text-balance text-center text-sm">
        <span className="flex items-center">
          <IconCopyright className="size-4" />
          {new Date().getFullYear()}
        </span>
        Made with
        <IconHeart className="size-4 text-rose-500 transition-colors duration-150 hover:fill-rose-500" />
        by
        <span className="transition-colors duration-150 hover:text-primary">Quatro</span>
      </p>
      <div className="flex items-center gap-5">
        <Link href="#">
          <IconBrandFacebook className="size-4" />
        </Link>
        <Link href="#">
          <IconBrandInstagram className="size-4" />
        </Link>
        <Link href="#">
          <IconBrandLinkedin className="size-4" />
        </Link>
        <Link href="#">
          <IconBrandX className="size-4" />
        </Link>
      </div>
    </footer>
  );
}
