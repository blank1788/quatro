"use client";
import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import { HeroHeader } from "@/components/landing/header";
import { Button } from "@/components/ui/button";
import { AnimatedGroup } from "../ui/animated-group";
import { TextEffect } from "../ui/text-effect";
import { HeroPlayer } from "../videos/players/hero-player";

const transitionVariants = {
  item: {
    hidden: {
      filter: "blur(12px)",
      opacity: 0,
      y: 12,
    },
    visible: {
      filter: "blur(0px)",
      opacity: 1,
      transition: {
        bounce: 0.3,
        duration: 1.5,
        type: "spring",
      },
      y: 0,
    },
  },
};

export default function HeroSection() {
  return (
    <>
      <HeroHeader />
      <main className="overflow-hidden">
        <div aria-hidden className="absolute inset-0 isolate hidden opacity-65 contain-strict lg:block">
          <div className="absolute top-0 left-0 h-320 w-140 -translate-y-87.5 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,85%,.08)_0,hsla(0,0%,55%,.02)_50%,hsla(0,0%,45%,0)_80%)]" />
          <div className="absolute top-0 left-0 h-320 w-60 -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.06)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)] [translate:5%_-50%]" />
          <div className="absolute top-0 left-0 h-320 w-60 -translate-y-87.5 -rotate-45 bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.04)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)]" />
        </div>
        <section>
          <div className="relative pt-24 md:pt-36">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 size-full [background:radial-gradient(125%_125%_at_50%_100%,transparent_0%,var(--color-background)_75%)]"
            />

            <div className="mx-auto max-w-7xl px-6">
              <div className="text-center sm:mx-auto lg:mt-0 lg:mr-auto">
                <AnimatedGroup variants={transitionVariants}>
                  <Link
                    className="group mx-auto flex w-fit items-center gap-4 rounded-full border bg-muted p-1 pl-4 shadow-md shadow-zinc-950/5 transition-colors duration-300 hover:bg-background dark:border-t-white/5 dark:shadow-zinc-950 dark:hover:border-t-border"
                    href="#link"
                  >
                    <span className="text-foreground text-sm">Introducing Support for AI Models</span>
                    <span className="block h-4 w-0.5 border-l bg-white dark:border-background dark:bg-zinc-700" />

                    <div className="size-6 overflow-hidden rounded-full bg-background duration-500 group-hover:bg-muted">
                      <div className="flex w-12 -translate-x-1/2 duration-500 ease-in-out group-hover:translate-x-0">
                        <span className="flex size-6">
                          <IconArrowRight className="m-auto size-3" />
                        </span>
                        <span className="flex size-6">
                          <IconArrowRight className="m-auto size-3" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </AnimatedGroup>

                <TextEffect
                  as="h1"
                  className="mx-auto mt-8 max-w-4xl text-balance text-5xl max-md:font-semibold md:text-7xl lg:mt-16 xl:text-[5.25rem]"
                  preset="fade-in-blur"
                  speedSegment={0.3}
                >
                  Modern Solutions for Customer Engagement
                </TextEffect>
                <TextEffect
                  as="p"
                  className="mx-auto mt-8 max-w-2xl text-balance text-lg"
                  delay={0.5}
                  per="line"
                  preset="fade-in-blur"
                  speedSegment={0.3}
                >
                  Highly customizable components for building modern websites and applications that look and feel the
                  way you mean it.
                </TextEffect>

                <AnimatedGroup
                  className="mt-12 flex flex-col items-center justify-center gap-2 md:flex-row"
                  variants={{
                    container: {
                      visible: {
                        transition: {
                          delayChildren: 0.75,
                          staggerChildren: 0.05,
                        },
                      },
                    },
                    ...transitionVariants,
                  }}
                >
                  <Button nativeButton={false} render={<Link href="/login">Start Building</Link>} size="lg" />
                  <Button
                    key={2}
                    nativeButton={false}
                    render={<Link href="/demo">Request a demo</Link>}
                    size="lg"
                    variant="ghost"
                  />
                </AnimatedGroup>
              </div>
            </div>

            <AnimatedGroup
              variants={{
                container: {
                  visible: {
                    transition: {
                      delayChildren: 0.75,
                      staggerChildren: 0.05,
                    },
                  },
                },
                ...transitionVariants,
              }}
            >
              <div className="mask-b-from-55% relative mt-8 -mr-56 overflow-hidden px-2 sm:mt-12 sm:mr-0 md:mt-20">
                <div className="relative inset-shadow-2xs mx-auto max-w-6xl overflow-hidden rounded-2xl border bg-background p-0.5 shadow-lg shadow-zinc-950/15 ring-1 ring-background dark:inset-shadow-white/20">
                  <HeroPlayer />
                </div>
              </div>
            </AnimatedGroup>
          </div>
        </section>
        {/* <section className="bg-background pt-16 pb-16 md:pb-32">
          <div className="group relative m-auto max-w-5xl px-6">
            <div className="absolute inset-0 z-10 flex scale-95 items-center justify-center opacity-0 duration-500 group-hover:scale-100 group-hover:opacity-100">
              <Link className="block text-sm duration-150 hover:opacity-75" href="/">
                <span> Meet Our Customers</span>

                <IconChevronRight className="ml-1 inline-block size-3" />
              </Link>
            </div>
            <div className="mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-x-12 gap-y-8 transition-all duration-500 **:fill-foreground group-hover:opacity-50 group-hover:blur-xs sm:gap-x-16 sm:gap-y-14 md:grid-cols-4">
              <div className="flex items-center">
                <Bolt className="mx-auto h-5 w-full" />
              </div>
              <div className="flex items-center">
                <VercelFull className="mx-auto h-4 w-full" />
              </div>
              <div className="flex items-center">
                <SupabaseFull className="mx-auto h-6" />
              </div>
              <div className="flex items-center">
                <Hulu className="mx-auto h-4 w-full" />
              </div>
              <div className="flex items-center">
                <Spotify className="mx-auto h-6 w-full" />
              </div>
              <div className="flex items-center">
                <FirebaseFull className="mx-auto h-6 w-full" />
              </div>
              <div className="flex items-center">
                <Beacon className="mx-auto h-4 w-full" />
              </div>

              <div className="flex items-center">
                <Claude className="mx-auto h-5 w-full" />
              </div>
            </div>
          </div>
        </section> */}
      </main>
    </>
  );
}
