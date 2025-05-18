"use client";

import { useState, useEffect, useMemo } from "react";
import { CalendarDays, MapPin, Search } from "lucide-react";
import {
  filterEvents,
  categories,
  venues,
  formatEventDate,
} from "@/lib/dummy-data";
import { Event, EventFilters } from "@/lib/types";
import EventCard from "@/components/events/EventCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import useFetchEntity from "@/hooks/useFetchEntity";

export default function EventsPage() {
  // Fetch events from backend
  const {
    data: backendEvents = [],
    isLoading,
    error,
  } = useFetchEntity<any[]>("event");

  // Transform backend events to frontend Event type
  const allEvents: Event[] = useMemo(() => {
    return backendEvents.map((e) => ({
      id: String(e.id),
      title: e.name,
      description: e.description,
      imageUrl: e.image,
      eventDate: new Date(e.eventDate),
      categoryId: String(e.categoryId),
      category: e.category
        ? { id: String(e.category.id), name: e.category.name }
        : undefined,
      venueId: String(e.venueId),
      venue: e.venue
        ? {
            id: String(e.venue.id),
            name: e.venue.name,
            address: e.venue.address,
            city: e.venue.city || e.location || "",
            state: e.venue.state || "",
            postalCode: e.venue.postalCode || "",
            country: e.venue.country || "",
            capacity: e.venue.capacity || 0,
          }
        : undefined,
      ticketTypes: e.ticketTypes || [],
      totalTickets: e.totalTickets || 0,
      soldTickets: e.soldTickets || 0,
      isFeatured: e.isFeatured || false,
      createdAt: new Date(e.createdAt),
      updatedAt: new Date(e.updatedAt),
    }));
  }, [backendEvents]);

  const [filters, setFilters] = useState<EventFilters>({});
  const [date, setDate] = useState<Date | undefined>(undefined);

  // Memoize filtered events to avoid unnecessary recalculations
  const filteredEvents = useMemo(() => {
    return filterEvents(allEvents, filters);
  }, [allEvents, filters]);

  // Update filters
  const updateFilters = (key: keyof EventFilters, value: any) => {
    if (!value || value === "all") {
      // Remove the filter if value is empty or "all"
      const { [key]: _, ...rest } = filters;
      setFilters(rest);
    } else {
      setFilters((prev) => ({ ...prev, [key]: value }));
    }
  };

  // Update date filter
  const handleDateSelect = (date: Date | undefined) => {
    setDate(date);
    updateFilters("date", date);
  };

  // Clear all filters
  const clearFilters = () => {
    setFilters({});
    setDate(undefined);
  };

  // Add loading and error states
  if (isLoading) {
    return (
      <div className="container py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Loading events...</h1>
      </div>
    );
  }
  if (error) {
    return (
      <div className="container py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Failed to load events</h1>
        <p className="text-muted-foreground">Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="container py-8 flex flex-1 justify-center items-center">
      <div className="flex flex-col">
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          Browse Events
        </h1>
        <p className="text-muted-foreground mb-8">
          Discover and book tickets for events that match your interests
        </p>

        {/* Filters Section */}
        <div className="bg-card rounded-lg border p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search events..."
                className="pl-10"
                value={filters.search || ""}
                onChange={(e) => updateFilters("search", e.target.value)}
              />
            </div>

            <Select
              value={filters.categoryId || "all"}
              onValueChange={(value) => updateFilters("categoryId", value)}
            >
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={filters.location || "all"}
              onValueChange={(value) => updateFilters("location", value)}
            >
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {venues.map((venue) => (
                  <SelectItem key={venue.id} value={venue.city}>
                    {venue.city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full md:w-[200px] justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarDays className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : "Select date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={handleDateSelect}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="flex justify-between items-center">
            <div className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">
                {filteredEvents.length}
              </span>{" "}
              events found
            </div>
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear Filters
            </Button>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-8">
          {/* If no events match filters */}
          {filteredEvents.length === 0 && (
            <div className="text-center py-12 space-y-4">
              <h3 className="text-xl font-semibold">No events found</h3>
              <p className="text-muted-foreground">
                Try adjusting your filters or search criteria
              </p>
              <Button onClick={clearFilters}>Clear Filters</Button>
            </div>
          )}

          {/* Group events by month */}
          {Object.entries(
            filteredEvents.reduce<Record<string, Event[]>>((acc, event) => {
              const month = format(new Date(event.eventDate), "MMMM yyyy");
              if (!acc[month]) {
                acc[month] = [];
              }
              acc[month].push(event);
              return acc;
            }, {})
          ).map(([month, events]) => (
            <div key={month} className="space-y-4">
              <h2 className="text-2xl font-semibold flex items-center gap-2">
                <CalendarDays className="h-5 w-5" />
                {month}
              </h2>
              <Separator />
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {events.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
