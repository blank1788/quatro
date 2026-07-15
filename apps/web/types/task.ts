export type TaskStatus = "todo" | "in_progress" | "review" | "done";

export type TaskPriority = "low" | "medium" | "high" | "urgent";

export interface Task {
  assigneeIds: string[];
  createdAt: Date;

  createdById: string;
  description: string | null;
  dueDate: Date | null;
  id: string;
  priority: TaskPriority;
  projectId: string | null;

  startDate: Date | null;

  status: TaskStatus;

  title: string;
  updatedAt: Date;
}
