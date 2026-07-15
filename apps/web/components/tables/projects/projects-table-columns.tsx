"use client";

import {
  IconArchive,
  IconDots,
  IconEye,
  IconLabel,
  IconPencil,
  IconShare,
  IconTrash,
  IconUser,
  IconUserBolt,
} from "@tabler/icons-react";
import type { Column, ColumnDef } from "@tanstack/react-table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Status, StatusIndicator, StatusLabel } from "@/components/ui/status";
import type { Project } from "@/types/project";
import { DataTableColumnHeader } from "../../data-table/data-table-column-header";
import { Button } from "../../ui/button";
import { Checkbox } from "../../ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../ui/dropdown-menu";

export const columns: ColumnDef<Project>[] = [
  {
    cell: ({ row }) => (
      <Checkbox
        aria-label="Select row"
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
      />
    ),
    enableHiding: false,
    enableSorting: false,
    header: ({ table }) => (
      <Checkbox
        aria-label="Select all"
        checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
      />
    ),
    id: "select",
    size: 32,
  },
  {
    accessorKey: "name",
    cell: ({ row }) => <span className="select-all font-medium">{row.original.name}</span>,
    enableColumnFilter: true,
    header: ({ column }: { column: Column<Project, unknown> }) => (
      <DataTableColumnHeader column={column} label="Project Name" />
    ),
    id: "name",
    meta: {
      icon: IconLabel,
      label: "Project Name",
      placeholder: "Search Projects...",
      variant: "text",
    },
  },
  {
    accessorKey: "status",
    cell: ({ row }) => (
      <Status
        variant={
          row.original.status === "active"
            ? "default"
            : row.original.status === "cancelled"
              ? "error"
              : row.original.status === "completed"
                ? "success"
                : row.original.status === "on_hold"
                  ? "warning"
                  : row.original.status === "planning"
                    ? "info"
                    : "default"
        }
      >
        <StatusIndicator />
        <StatusLabel className="capitalize">{row.original.status}</StatusLabel>
      </Status>
    ),
    enableColumnFilter: true,
    header: ({ column }: { column: Column<Project, unknown> }) => (
      <DataTableColumnHeader column={column} label="Status" />
    ),
    id: "status",
    meta: {
      label: "Role",
      options: [
        { icon: IconUserBolt, label: "Admin", value: "admin" },
        { icon: IconUser, label: "User", value: "user" },
      ],
      variant: "multiSelect",
    },
  },
  {
    cell: ({ row }) => {
      const handleDelete = () => {
        console.info("Project Deleted"); //TODO: Add project delete implementation
      };

      const preventSelect = (e: Event) => e.preventDefault();

      return (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button size="icon" variant="ghost">
                <IconDots className="size-4" />
                <span className="sr-only">Open menu</span>
              </Button>
            }
          />
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem>
              <IconEye />
              View {row.original.name}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IconShare />
              Share
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IconPencil />
              Edit
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <IconArchive />
              Archive
            </DropdownMenuItem>
            <AlertDialog>
              <AlertDialogTrigger
                render={
                  <DropdownMenuItem onSelect={handleDelete} variant="destructive">
                    <IconTrash />
                    Delete
                  </DropdownMenuItem>
                }
              />
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="font-normal">Delete Project {row.original.name}</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete this project? This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete} variant="destructive">
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
    id: "actions",
    size: 32,
  },
];
