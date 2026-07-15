import { IconArrowsMaximize, IconArrowsMinimize } from "@tabler/icons-react";
import { useEffect, useRef } from "react";
import { useFullscreen } from "@/hooks/use-fullscreen";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

export default function FullscreenButton({ className, ...props }: React.ComponentProps<typeof Button>) {
  const documentRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    documentRef.current = document.documentElement;
  }, []);

  const { isFullscreen, toggle } = useFullscreen();

  return (
    <Button className={cn(className)} onClick={toggle} size="icon" variant="ghost" {...props}>
      {isFullscreen ? <IconArrowsMinimize /> : <IconArrowsMaximize />}
      <span className="sr-only">Toggle Fullscreen</span>
    </Button>
  );
}
