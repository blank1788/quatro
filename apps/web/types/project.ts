export type ProjectStatus = "planning" | "active" | "on_hold" | "completed" | "cancelled";

export type ProjectPriority = "low" | "medium" | "high" | "urgent";

export interface Project {
  createdAt: Date;

  createdById: string;

  description: string | null;
  dueDate: Date | null;
  id: string;

  name: string;
  priority: ProjectPriority;

  progress: number;
  slug: string;

  startDate: Date | null;

  status: ProjectStatus;
  updatedAt: Date;
}

// export type ProjectRole = "owner" | "manager" | "member" | "viewer";

// export interface ProjectMember {
//   joinedAt: Date;
//   projectId: string;

//   role: ProjectRole;
//   userId: string;
// }
