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
import { Separator } from "@/components/ui/separator";
import useFetchEntity from "@/hooks/useFetchEntity";
import useDeleteEntity from "@/hooks/useDeleteEntity";
import { EventDeleteDialog } from "@/components/events/EventDeleteDialog";

export default function EventsPage() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [currentEvent, setCurrentEvent] = useState<Event | null>(null);
  // Fetch events from API
  const {
    data: events = [],
    isLoading,
    error,
  } = useFetchEntity<Event[]>("event");
  const deleteEvent = useDeleteEntity("event");

  const handleDeleteClick = (eventId: string) => {
    setCurrentEvent(events.find((e) => e.id === eventId) || null);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (currentEvent) {
      deleteEvent.mutate(currentEvent.id);
    }
  };

  // Define columns for event table (match API structure)
  const columns: ColumnDef<any>[] = [
    {
      accessorKey: "name",
      header: "Event",
      cell: ({ row }) => {
        const event = row.original;
        return (
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-md overflow-hidden">
              <img
                src={event.image}
                alt={event.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="font-medium">{event.name}</div>
              <div className="text-xs text-muted-foreground">
                ID: {event.id}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "eventDate",
      header: "Date & Time",
      cell: ({ row }) => {
        const date = new Date(row.original.eventDate);
        return (
          <div className="flex items-center gap-1">
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-sm">{format(date, "MMM d, yyyy")}</div>
              <div className="text-xs text-muted-foreground">
                {format(date, "HH:mm")}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "location",
      header: "Location",
      cell: ({ row }) => <div>{row.original.location}</div>,
    },
    {
      accessorKey: "categoryId",
      header: "Category ID",
      cell: ({ row }) => <div>{row.original.categoryId}</div>,
    },
    {
      accessorKey: "venueId",
      header: "Venue ID",
      cell: ({ row }) => <div>{row.original.venueId}</div>,
    },
    {
      accessorKey: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const event = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Link href={`/admin/events/${event.id}/edit`}>
                  <PencilIcon className="mr-2 h-4 w-4" /> Edit Event
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/admin/events/${event.id}/tickets`}>
                  <PlusCircle className="mr-2 h-4 w-4" /> Manage Tickets
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => handleDeleteClick(event.id)}
              >
                <TrashIcon className="mr-2 h-4 w-4" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  if (isLoading) {
    return <div className="container py-8">Loading events...</div>;
  }
  if (error) {
    return (
      <div className="container py-8 text-red-500">Failed to load events.</div>
    );
  }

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
        searchColumn="name"
        searchPlaceholder="Search events..."
      />

      <EventDeleteDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        event={currentEvent}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
