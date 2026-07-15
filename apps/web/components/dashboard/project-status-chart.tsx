"use client";

import { useMemo, useState } from "react";

import { Legend } from "@/components/charts/legend/legend";
import { LegendItem } from "@/components/charts/legend/legend-item";
import { LegendLabel } from "@/components/charts/legend/legend-label";
import { LegendMarker } from "@/components/charts/legend/legend-marker";
import { LegendValue } from "@/components/charts/legend/legend-value";
import PieCenter from "../charts/pie-center";
import PieChart from "../charts/pie-chart";
import PieSlice from "../charts/pie-slice";

const pieData = [
  {
    color: "var(--chart-1)",
    label: "Active",
    value: 8,
  },
  {
    color: "var(--chart-2)",
    label: "Completed",
    value: 31,
  },
  {
    color: "var(--chart-3)",
    label: "Pending Review",
    value: 4,
  },
];

export function ProjectStatusChart() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const totalProjects = useMemo(() => pieData.reduce((sum, item) => sum + item.value, 0), []);

  return (
    <div className="flex flex-col items-center gap-6">
      <PieChart data={pieData} hoveredIndex={hoveredIndex} innerRadius={55} onHoverChange={setHoveredIndex} size={220}>
        {pieData.map((_, index) => (
          <PieSlice index={index} key={index} />
        ))}

        <PieCenter defaultLabel="Projects" />
      </PieChart>

      <Legend
        className="flex-row flex-wrap justify-center gap-3"
        hoveredIndex={hoveredIndex}
        items={pieData}
        onHoverChange={setHoveredIndex}
      >
        <LegendItem className="flex items-center gap-2 px-3 py-2">
          <div className="flex items-center gap-2">
            <LegendMarker />
            <LegendLabel />
          </div>

          <LegendValue />
        </LegendItem>
      </Legend>
    </div>
  );
}
