"use client";

import { IconDots, IconLabel, IconUser, IconUserBolt, IconX } from "@tabler/icons-react";
import type { Column, ColumnDef } from "@tanstack/react-table";
import type { User } from "@/lib/auth";
import { DataTableColumnHeader } from "../../data-table/data-table-column-header";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Checkbox } from "../../ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "../../ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../ui/tooltip";

export const columns: ColumnDef<User>[] = [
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
    cell: ({ row }) => {
      const user = row.original;
      return (
        <div className="flex items-center gap-1.5">
          <Avatar className="size-8">
            <AvatarImage alt={user.name} src={user.image ?? undefined} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="select-all font-medium">{user.name}</span>

            {user.displayUsername && <span className="text-muted-foreground text-xs">{user.displayUsername}</span>}
          </div>
        </div>
      );
    },
    enableColumnFilter: true,
    header: ({ column }: { column: Column<User, unknown> }) => (
      <DataTableColumnHeader column={column} label="Full Name" />
    ),
    id: "name",
    meta: {
      icon: IconLabel,
      label: "Full Name",
      placeholder: "Search Names...",
      variant: "text",
    },
  },
  {
    accessorKey: "email",
    cell: ({ cell, row }) => {
      const isVerified = row.original.emailVerified;
      return (
        <div className="flex items-center gap-1">
          <span className="select-all truncate">{cell.getValue<User["email"]>()}</span>
          {!isVerified && (
            <Tooltip>
              <TooltipTrigger render={<IconX className="size-4 text-destructive" />} />

              <TooltipContent>
                <p>Email not verified</p>
              </TooltipContent>
            </Tooltip>
          )}
        </div>
      );
    },
    enableColumnFilter: true,
    filterFn: (row, _columnId, filterValues: string[]) => {
      const verified = row.original.emailVerified;
      const status = verified ? "verified" : "unverified";
      return filterValues.includes(status);
    },
    header: ({ column }: { column: Column<User, unknown> }) => <DataTableColumnHeader column={column} label="Email" />,
    id: "email",
    meta: {
      label: "Email",
      options: [
        { label: "Not Verified", value: "unverified" },
        { label: "Verified", value: "verified" },
      ],
      variant: "multiSelect",
    },
    sortingFn: (a, b) => Number(a.original.emailVerified) - Number(b.original.emailVerified),
  },
  {
    accessorKey: "role",
    cell: ({ cell }) => {
      const role = cell.getValue<User["role"]>();
      const Icon = role === "admin" ? IconUserBolt : IconUser;

      return (
        <Badge className="capitalize" variant="outline">
          <Icon />
          {role}
        </Badge>
      );
    },
    enableColumnFilter: true,
    header: ({ column }: { column: Column<User, unknown> }) => <DataTableColumnHeader column={column} label="Role" />,
    id: "role",
    meta: {
      label: "Role",
      options: [
        { icon: IconUserBolt, label: "Admin", value: "admin" },
        { icon: IconUser, label: "User", value: "user" },
      ],
      variant: "multiSelect",
    },
  },
  // {
  //   id: "phoneNumber",
  //   accessorKey: "phoneNumber",
  //   filterFn: (row, _columnId, filterValues: string[]) => {
  //     const phone = row.original.phoneNumber;
  //     const verified = row.original.phoneNumberVerified;

  //     const status = !phone ? "missing" : !verified ? "unverified" : "verified";

  //     return filterValues.includes(status);
  //   },
  //   sortingFn: (a, b) => {
  //     const rank = (row: typeof a) => {
  //       if (!row.original.phoneNumber) return 2;
  //       if (!row.original.phoneNumberVerified) return 1;
  //       return 0;
  //     };
  //     return rank(a) - rank(b);
  //   },
  //   header: ({ column }: { column: Column<User, unknown> }) => (
  //     <DataTableColumnHeader column={column} label="Phone Number" />
  //   ),
  //   cell: ({ cell, row }) => {
  //     const phoneNumber = cell.getValue<User["phoneNumber"]>();
  //     const isVerified = row.original.phoneNumberVerified;
  //     if (!phoneNumber) {
  //       return (
  //         <Status>
  //           <StatusLabel>Not Provided</StatusLabel>
  //         </Status>
  //       );
  //     }
  //     return (
  //       <div className="flex items-center gap-1.5">
  //         <span>{phoneNumber}</span>
  //         {!isVerified && (
  //           <Tooltip>
  //             <TooltipTrigger render={<IconX className="size-4 text-destructive" />} />
  //             <TooltipContent>
  //               <p>Phone Number not verified</p>
  //             </TooltipContent>
  //           </Tooltip>
  //         )}
  //       </div>
  //     );
  //   },
  //   meta: {
  //     label: "Phone",
  //     variant: "multiSelect",
  //     options: [
  //       { label: "Not Provided", value: "missing" },
  //       { label: "Not Verified", value: "unverified" },
  //       { label: "Verified", value: "verified" },
  //     ],
  //   },
  //   enableColumnFilter: true,
  // },
  {
    cell: ({ row }) => {
      const user = row.original;

      // const handleImpersonate = () => {
      //   authClient.admin.impersonateUser({
      //     userId: user.id,
      //     fetchOptions: {
      //       onSuccess() {
      //         toast.info(`Now impersonating ${user.name}`);
      //         router.refresh();
      //       },
      //       onError: (ctx) => {
      //         toast.error(ctx.error.message ?? "Something went wrong");
      //       },
      //     },
      //   });
      // };

      // const handleUnban = () => {
      //   authClient.admin.unbanUser({
      //     userId: user.id,
      //     fetchOptions: {
      //       onSuccess() {
      //         toast.success(`${user.name} has been unbanned`);
      //         router.refresh();
      //       },
      //       onError: (ctx) => {
      //         toast.error(ctx.error.message ?? "Something went wrong");
      //       },
      //     },
      //   });
      // };

      // const handleDelete = () => {
      //   authClient.admin.removeUser({
      //     userId: user.id,
      //     fetchOptions: {
      //       onSuccess() {
      //         toast.success(`${user.name} has been removed`);
      //         router.refresh();
      //       },
      //       onError: (ctx) => {
      //         toast.error(ctx.error.message ?? "Something went wrong");
      //       },
      //     },
      //   });
      // };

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
          <DropdownMenuContent align="end" className="w-[160px]">
            {/* <ResponsiveDialog
              trigger={
                <DropdownMenuItem onSelect={preventSelect}>
                  <UserPen className="size-4" />
                  Edit
                </DropdownMenuItem>
              }
              title={`Edit ${user.name}`}
            >
              <Tabs defaultValue="info" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="info">Info</TabsTrigger>
                  <TabsTrigger value="role">Role</TabsTrigger>
                  <TabsTrigger value="password">Password</TabsTrigger>
                </TabsList>

                <TabsContent value="info">
                  <EditUserInfoForm user={user} />
                </TabsContent>

                <TabsContent value="role">
                  <EditUserRoleForm user={user} />
                </TabsContent>

                <TabsContent value="password">
                  <EditUserPasswordForm user={user} />
                </TabsContent>
              </Tabs>
            </ResponsiveDialog>

            <ConfirmAlertDialog
              trigger={
                <DropdownMenuItem onSelect={preventSelect}>
                  <UserSearch className="size-4" />
                  Impersonate
                </DropdownMenuItem>
              }
              description="You will be able to impersonate the user until you stop."
              onAction={() => handleImpersonate()}
            />

            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <Copy className="size-4" />
                Copy
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem onSelect={() => clipboard.copy(user.id)}>
                  Copy ID
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => clipboard.copy(user.email)}>
                  Copy Email
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => clipboard.copy(user.phoneNumber ?? "")}>
                  Copy Phone
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>

            <DropdownMenuSeparator />

            {user.banned ? (
              <ConfirmAlertDialog
                trigger={
                  <DropdownMenuItem variant="destructive" onSelect={preventSelect}>
                    <UserCheck className="size-4" />
                    Unban
                  </DropdownMenuItem>
                }
                description="This will unban the user and user can log in back."
                onAction={() => handleUnban()}
                variant="destructive"
              />
            ) : (
              <ResponsiveDialog
                trigger={
                  <DropdownMenuItem variant="destructive" onSelect={preventSelect}>
                    <UserX className="size-4" />
                    Ban
                  </DropdownMenuItem>
                }
                title={`Ban ${user.name}`}
              >
                Put the fucking user ban form here 😶‍🌫️
              </ResponsiveDialog>
            )}

            <DropdownMenuSeparator />

            <ConfirmAlertDialog
              trigger={
                <DropdownMenuItem variant="destructive" onSelect={preventSelect}>
                  <Trash2 className="size-4" />
                  Delete
                </DropdownMenuItem>
              }
              description="This will permanently remove the user and all their data."
              variant="destructive"
              onAction={() => handleDelete()}
            /> */}
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
    id: "actions",
    size: 32,
  },
];
