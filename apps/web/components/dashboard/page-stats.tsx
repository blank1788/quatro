import type { Icon } from "@tabler/icons-react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface PageStat {
  icon: Icon;
  lastUpdated?: string;
  mainStat?: string;
  secondaryStat?: string;
  title: string;
  value: string;
}

interface PageStatsProps {
  className?: string;
  stats: PageStat[];
}

export default function PageStats({ stats, className }: PageStatsProps) {
  return (
    <div className={cn("grid gap-6 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {stats.map((stat) => {
        const IconComponent = stat.icon;

        return (
          <Card
            className={cn(
              "group relative overflow-hidden border-border/50 bg-card/30 backdrop-blur-md",
              "transition-all duration-300",
              "hover:border-primary/50 hover:shadow-primary/10 hover:shadow-xl"
            )}
            key={stat.title}
          >
            <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-primary/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="absolute top-0 right-0 -mt-5 -mr-5 size-20 rounded-full bg-primary/10 blur-xl" />
            </div>

            <CardHeader>
              <CardDescription className="font-medium text-muted-foreground text-sm">{stat.title}</CardDescription>

              <CardTitle className="font-semibold @[250px]/card:text-3xl text-2xl tabular-nums">{stat.value}</CardTitle>

              <CardAction className="rounded-lg bg-primary/10 p-2">
                <IconComponent className="size-8 text-primary" />
              </CardAction>
            </CardHeader>

            {(stat.mainStat || stat.secondaryStat) && (
              <CardContent className="flex flex-col items-start gap-1.5 text-sm">
                {stat.mainStat && <div className="line-clamp-1 font-medium">{stat.mainStat}</div>}

                {stat.secondaryStat && <div className="text-muted-foreground">{stat.secondaryStat}</div>}
              </CardContent>
            )}

            {stat.lastUpdated && (
              <CardFooter
                className={cn(
                  "max-h-0 overflow-hidden p-0",
                  "text-muted-foreground text-xs",
                  "opacity-0 transition-all duration-300",
                  "group-hover:max-h-40",
                  "group-hover:px-6",
                  "group-hover:py-4",
                  "group-hover:opacity-100"
                )}
              >
                <div className="flex w-full justify-between">
                  <span>Last Updated</span>
                  <span>{stat.lastUpdated}</span>
                </div>
              </CardFooter>
            )}
          </Card>
        );
      })}
    </div>
  );
}
