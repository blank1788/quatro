"use client";

import { IconCalendar, IconDots, IconLink, IconMapPin, IconUserPlus } from "@tabler/icons-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card } from "../ui/card";

export function Profile() {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <Card className="pt-0">
      {/* Cover Image with Gradient Animation */}
      <div
        aria-label="Profile cover background"
        className="relative h-48 w-full overflow-hidden rounded-b-2xl md:h-64"
        role="img"
      >
        <motion.div
          animate={{
            background: [
              "linear-gradient(45deg, #667eea 0%, #764ba2 100%)",
              "linear-gradient(45deg, #f093fb 0%, #f5576c 100%)",
              "linear-gradient(45deg, #4facfe 0%, #00f2fe 100%)",
              "linear-gradient(45deg, #43e97b 0%, #38f9d7 100%)",
              "linear-gradient(45deg, #667eea 0%, #764ba2 100%)",
            ],
          }}
          className="absolute inset-0"
          transition={{
            duration: 15,
            ease: "linear",
            repeat: Number.POSITIVE_INFINITY,
          }}
        />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      <div className="container mx-auto max-w-4xl px-4 pb-6 sm:px-6">
        {/* Profile Header */}
        <div className="relative -mt-8 mb-6 flex flex-col items-start gap-4 sm:-mt-8 sm:mb-8 md:flex-row md:items-end md:justify-between">
          <div className="flex items-end gap-4 sm:gap-6">
            <motion.div
              animate={{ opacity: 1, scale: 1 }}
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: 0.2 }}
            >
              <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-background bg-background shadow-xl sm:h-32 sm:w-32">
                <Avatar className="h-full w-full">
                  <AvatarImage
                    alt="Moumen Soliman's profile picture"
                    className="object-cover"
                    src="https://github.com/shadcn.png"
                  />
                  <AvatarFallback className="text-2xl sm:text-4xl">MS</AvatarFallback>
                </Avatar>
              </div>
            </motion.div>

            <div className="mb-1 space-y-0.5 sm:mb-2 sm:space-y-1">
              <h1 className="font-bold text-foreground text-xl tracking-tight sm:text-2xl md:text-3xl">
                Moumen Soliman
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base">@moumensoliman</p>
            </div>
          </div>

          <div className="flex w-full gap-2 sm:gap-3 md:mb-2 md:w-auto">
            <Button
              aria-label={isFollowing ? "Unfollow Moumen Soliman" : "Follow Moumen Soliman"}
              className={cn(
                "flex-1 gap-2 transition-all md:flex-none",
                isFollowing ? "bg-secondary text-secondary-foreground hover:bg-secondary/80" : ""
              )}
              onClick={() => setIsFollowing(!isFollowing)}
              variant={isFollowing ? "secondary" : "default"}
            >
              <IconUserPlus aria-hidden="true" className="h-4 w-4" />
              {isFollowing ? "Following" : "Follow"}
            </Button>
            <Button aria-label="Message Moumen Soliman" className="flex-1 md:flex-none" variant="outline">
              Message
            </Button>
            <Button aria-label="More profile options" className="border border-border/40" size="icon" variant="ghost">
              <IconDots aria-hidden="true" className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Bio & Stats */}
        <section aria-label="User bio and statistics" className="grid gap-8 md:grid-cols-[2fr,1fr]">
          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-foreground/90 text-sm leading-relaxed sm:text-base">
                Product Designer & Frontend Developer. Passionate about building beautiful, accessible user interfaces.
                Creating digital experiences that matter. ✨
              </p>

              <div className="flex flex-wrap gap-3 text-muted-foreground text-xs sm:gap-4 sm:text-sm">
                <div className="flex items-center gap-1.5">
                  <IconMapPin aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <IconLink aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <a
                    aria-label="Visit Moumen Soliman's website"
                    className="hover:text-primary hover:underline"
                    href="#"
                  >
                    moumen.dev
                  </a>
                </div>
                <div className="flex items-center gap-1.5">
                  <IconCalendar aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>Joined March 2024</span>
                </div>
              </div>

              <div className="flex gap-4 pt-2 text-sm sm:gap-6 sm:text-base">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-foreground">1,240</span>
                  <span className="text-muted-foreground">Following</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-foreground">8,560</span>
                  <span className="text-muted-foreground">Followers</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-foreground">342</span>
                  <span className="text-muted-foreground">Posts</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Card>
  );
}
