import { IconEditCircle } from "@tabler/icons-react";
import type { Metadata } from "next";
import { ClientOnly } from "@/components/client-only";
import { PageHeader } from "@/components/dashboard/page-header";
import { ProjectActivityChart } from "@/components/dashboard/project-activity-chart";
import { ProjectStatusChart } from "@/components/dashboard/project-status-chart";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function generateMetadata(): Metadata {
  return {
    title: "Project",
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        actions={
          <Button>
            <IconEditCircle />
            Edit Project
          </Button>
        }
        description="Monitor project status, deadlines, and team collaboration."
        title={`Project ${id}`}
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
            value="tasks"
          >
            Tasks
          </TabsTrigger>
          <TabsTrigger
            className="bg-transparent! shadow-none! data-active:-mb-0.75 data-active:rounded-b-none data-active:border-border data-active:border-b-2 data-active:border-b-background!"
            value="members"
          >
            Members
          </TabsTrigger>
          <TabsTrigger
            className="bg-transparent! shadow-none! data-active:-mb-0.75 data-active:rounded-b-none data-active:border-border data-active:border-b-2 data-active:border-b-background!"
            value="settings"
          >
            Settings
          </TabsTrigger>
        </TabsList>
        <TabsContent className="flex flex-1 flex-col gap-6" value="overview">
          {/* <PageStats stats={stats} /> */}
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
        <TabsContent value="kanban">kanban</TabsContent>
        <TabsContent value="calendar">calendar</TabsContent>
        <TabsContent value="reports">reports</TabsContent>
      </Tabs>
    </div>
  );
}
