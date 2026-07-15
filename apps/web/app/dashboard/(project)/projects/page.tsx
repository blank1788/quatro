import { IconArchive, IconBolt, IconCircleCheck, IconCirclePlus, IconFolder } from "@tabler/icons-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ClientOnly } from "@/components/client-only";
import { PageHeader } from "@/components/dashboard/page-header";
import PageStats, { type PageStat } from "@/components/dashboard/page-stats";
import { ProjectActivityChart } from "@/components/dashboard/project-activity-chart";
import { ProjectStatusChart } from "@/components/dashboard/project-status-chart";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const stats: PageStat[] = [
  {
    icon: IconFolder,
    lastUpdated: "Today, 8:23 AM",
    mainStat: "8 active",
    secondaryStat: "4 pending review",
    title: "Projects",
    value: "43",
  },
  {
    icon: IconBolt,
    lastUpdated: "Today, 8:23 AM",
    mainStat: "5 on schedule",
    secondaryStat: "3 nearing deadlines",
    title: "Active Projects",
    value: "8",
  },
  {
    icon: IconCircleCheck,
    lastUpdated: "Today, 8:23 AM",
    mainStat: "7 completed this month",
    secondaryStat: "92% success rate",
    title: "Completed",
    value: "31",
  },
  {
    icon: IconArchive,
    lastUpdated: "Today, 8:23 AM",
    mainStat: "Awaiting approval",
    secondaryStat: "2 submitted today",
    title: "Pending Review",
    value: "4",
  },
];

export function generateMetadata(): Metadata {
  return {
    title: "Projects",
  };
}

export default function ProjectsPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        actions={
          <Button
            nativeButton={false}
            render={
              <Link href="/dashboard/project/new">
                <IconCirclePlus />
                Add Project
              </Link>
            }
          />
        }
        description="Monitor project status, deadlines, and team collaboration."
        title="Projects"
      />
      <Tabs defaultValue="overview">
        <TabsList className="mb-3.5 justify-start gap-1.5 rounded-none border-b bg-transparent p-0">
          <TabsTrigger
            className="bg-transparent! shadow-none! data-active:-mb-0.75 data-active:rounded-b-none data-active:border-border data-active:border-b-2 data-active:border-b-background!"
            value="overview"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            className="bg-transparent! shadow-none! data-active:-mb-0.75 data-active:rounded-b-none data-active:border-border data-active:border-b-2 data-active:border-b-background!"
            value="projects"
          >
            All Projects
          </TabsTrigger>
          <TabsTrigger
            className="bg-transparent! shadow-none! data-active:-mb-0.75 data-active:rounded-b-none data-active:border-border data-active:border-b-2 data-active:border-b-background!"
            value="calendar"
          >
            Calendar
          </TabsTrigger>
          <TabsTrigger
            className="bg-transparent! shadow-none! data-active:-mb-0.75 data-active:rounded-b-none data-active:border-border data-active:border-b-2 data-active:border-b-background!"
            value="reports"
          >
            Reports
          </TabsTrigger>
        </TabsList>
        <TabsContent className="flex flex-1 flex-col gap-6" value="overview">
          <PageStats stats={stats} />
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="group relative overflow-hidden border-border/50 bg-card/30 backdrop-blur-md lg:col-span-2">
              <CardHeader>
                <CardTitle>Project Activity</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ProjectActivityChart isLoading={false} />
              </CardContent>
            </Card>

            <Card className="group relative overflow-hidden border-border/50 bg-card/30 backdrop-blur-md">
              <CardHeader>
                <CardTitle>Project Status</CardTitle>
              </CardHeader>
              <CardContent>
                <ClientOnly fallback={null}>
                  <ProjectStatusChart />
                </ClientOnly>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="projects">projects</TabsContent>
        <TabsContent value="calendar">calendar</TabsContent>
        <TabsContent value="reports">reports</TabsContent>
      </Tabs>
    </div>
  );
}
