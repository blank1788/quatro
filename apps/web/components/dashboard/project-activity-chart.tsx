"use client";

import AreaChart, { Area } from "@/components/charts/area-chart";
import Grid from "@/components/charts/grid";
import ChartTooltip from "@/components/charts/tooltip/chart-tooltip";
import XAxis from "@/components/charts/x-axis";

const chartData = [
  { completed: 1, created: 2, date: new Date("2026-01-01") },
  { completed: 2, created: 4, date: new Date("2026-02-01") },
  { completed: 3, created: 6, date: new Date("2026-03-01") },
  { completed: 4, created: 5, date: new Date("2026-04-01") },
  { completed: 5, created: 7, date: new Date("2026-05-01") },
  { completed: 6, created: 4, date: new Date("2026-06-01") },
];

interface ProjectActivityChartProps {
  isLoading?: boolean;
}

export function ProjectActivityChart({ isLoading = false }: ProjectActivityChartProps) {
  return (
    <AreaChart data={chartData} loadingLabel="Loading..." status={isLoading ? "loading" : "ready"}>
      <Grid fadeHorizontal horizontal shimmer shimmerSync />

      <Area dataKey="created" fadeEdges fill="var(--chart-line-primary)" fillOpacity={0.3} strokeWidth={2} />

      <Area dataKey="completed" fadeEdges fill="var(--chart-line-secondary)" fillOpacity={0.3} strokeWidth={2} />

      <XAxis />

      <ChartTooltip />
    </AreaChart>
  );
}
