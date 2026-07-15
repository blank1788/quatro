"use client";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/data-table/data-table";
import { DataTableFilterMenu } from "@/components/data-table/data-table-filter-menu";
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar";
// import { DataTableSortList } from "@/components/data-table/data-table-sort-list";
import { useDataTable } from "@/hooks/use-data-table";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  initialState?: any;
  pageCount?: number;
}

export function ProjectsTable<TData, TValue>({
  columns,
  data,
  pageCount = 0,
  initialState,
}: DataTableProps<TData, TValue>) {
  const { table } = useDataTable({
    columns,
    data,
    initialState,
    pageCount,
  });
  return (
    <DataTable table={table}>
      <DataTableToolbar table={table}>
        <DataTableFilterMenu table={table} />
        {/* <DataTableSortList table={table} /> */}
      </DataTableToolbar>
    </DataTable>
  );
}
