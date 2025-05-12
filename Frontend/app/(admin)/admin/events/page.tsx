"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
} from "@tanstack/react-table";
import { format } from "date-fns";
import {
  CalendarDays,
  CheckCircle2,
  Filter,
  MoreHorizontal,
  PencilIcon,
  PlusCircle,
  TrashIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { events } from "@/lib/dummy-data";
import { Event } from "@/lib/types";

export default function EventsPage() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});

  // Define columns for event table
  const columns: ColumnDef<Event>[] = [
    {
      accessorKey: "title",
      header: "Event",
      cell: ({ row }) => {
        const event = row.original;
        return (
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-md overflow-hidden">
              <img
                src={event.imageUrl}
                alt={event.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="font-medium">{event.title}</div>
              <div className="text-xs text-muted-foreground">
                ID: {event.id}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "date",
      header: "Date & Time",
      cell: ({ row }) => {
        const date = new Date(row.original.date);
        return (
          <div className="flex items-center gap-1">
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm">{format(date, "MMM d, yyyy")}</div>
              <div className="text-xs text-muted-foreground">
                {row.original.time}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "venue.city",
      header: "Location",
      cell: ({ row }) => {
        return (
          <div>
            {row.original.venue?.city}, {row.original.venue?.state}
          </div>
        );
      },
    },
    {
      accessorKey: "category.name",
      header: "Category",
      cell: ({ row }) => {
        return <div>{row.original.category?.name}</div>;
      },
    },
    {
      accessorKey: "soldTickets",
      header: "Tickets Sold",
      cell: ({ row }) => {
        const soldPercentage = Math.round(
          (row.original.soldTickets / row.original.totalTickets) * 100
        );
        return (
          <div>
            <div className="text-sm">
              {row.original.soldTickets} / {row.original.totalTickets}
            </div>
            <div className="w-full h-2 bg-secondary rounded-full mt-1">
              <div
                className={`h-full rounded-full ${
                  soldPercentage >= 75 ? "bg-orange-500" : "bg-primary"
                }`}
                style={{ width: `${soldPercentage}%` }}
              ></div>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const isFeatured = row.original.isFeatured;
        const date = new Date(row.original.date);
        const isUpcoming = date >= new Date();
        const soldPercentage = Math.round(
          (row.original.soldTickets / row.original.totalTickets) * 100
        );
        const isSoldOut = soldPercentage >= 99;

        return (
          <div className="flex flex-wrap gap-2">
            {isFeatured && (
              <Badge
                variant="outline"
                className="bg-primary/10 text-primary border-primary/20"
              >
                Featured
              </Badge>
            )}
            {isSoldOut ? (
              <Badge
                variant="outline"
                className="bg-orange-500/10 text-orange-500 border-orange-500/20"
              >
                Sold Out
              </Badge>
            ) : isUpcoming ? (
              <Badge
                variant="outline"
                className="bg-green-500/10 text-green-500 border-green-500/20"
              >
                Upcoming
              </Badge>
            ) : (
              <Badge
                variant="outline"
                className="bg-muted text-muted-foreground"
              >
                Past
              </Badge>
            )}
          </div>
        );
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const event = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Link href={`/admin/events/${event.id}`}>
                  <PencilIcon className="h-4 w-4 mr-2" />
                  Edit
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/events/${event.id}`} target="_blank">
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  View
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <TrashIcon className="h-4 w-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  return (
    <div className="container py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Events</h1>
          <p className="text-muted-foreground">
            Manage your events and ticket listings
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/events/new">
            <PlusCircle className="h-4 w-4 mr-2" />
            Add Event
          </Link>
        </Button>
      </div>

      <Separator className="my-6" />

      <DataTable
        columns={columns}
        data={events}
        searchColumn="title"
        searchPlaceholder="Search events..."
      />
    </div>
  );
}
