import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
  account: {
    user: r.one.user({
      from: r.account.userId,
      to: r.user.id,
    }),
  },
  apikey: {
    user: r.one.user({
      from: r.apikey.userId,
      to: r.user.id,
    }),
  },
  passkey: {
    user: r.one.user({
      from: r.passkey.userId,
      to: r.user.id,
    }),
  },
  project: {
    creator: r.one.user({
      from: r.project.createdById,
      to: r.user.id,
    }),
    members: r.many.projectMember(),
    tasks: r.many.task(),
  },
  projectMember: {
    project: r.one.project({
      from: r.projectMember.projectId,
      to: r.project.id,
    }),
    user: r.one.user({
      from: r.projectMember.userId,
      to: r.user.id,
    }),
  },
  session: {
    user: r.one.user({
      from: r.session.userId,
      to: r.user.id,
    }),
  },
  task: {
    assignees: r.many.taskAssignee(),
    creator: r.one.user({
      from: r.task.createdById,
      to: r.user.id,
    }),
    project: r.one.project({
      from: r.task.projectId,
      to: r.project.id,
    }),
  },
  taskAssignee: {
    task: r.one.task({
      from: r.taskAssignee.taskId,
      to: r.task.id,
    }),
    user: r.one.user({
      from: r.taskAssignee.userId,
      to: r.user.id,
    }),
  },
  user: {
    accounts: r.many.account(),
    apikeys: r.many.apikey(),

    createdTasks: r.many.task(),
    passkeys: r.many.passkey(),
    projectMemberships: r.many.projectMember(),

    projects: r.many.project(),
    sessions: r.many.session(),
    taskAssignments: r.many.taskAssignee(),
  },
}));
