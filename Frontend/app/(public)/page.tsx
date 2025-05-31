"use client";

import Link from "next/link";
import { CalendarDays, Clock, MapPin, Search, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import EventCard from "@/components/events/EventCard";
import { categories, venues } from "@/lib/dummy-data";
import useFetchEntity from "@/hooks/useFetchEntity";
import { Event } from "@/lib/types";
import { useMemo } from "react";

export default function Home() {
  // Fetch events from backend
  const {
    data: backendEvents = [],
    isLoading,
    error,
  } = useFetchEntity<any[]>("event");

  const allEvents: Event[] = useMemo(() => {
    return backendEvents.map((e) => ({
      id: String(e.id),
      title: e.title,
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

  const featuredEvents = useMemo(() => {
    return (
      allEvents
        // .filter((event) => event.isFeatured)
        .sort((a, b) => a.eventDate.getTime() - b.eventDate.getTime())
        .slice(0, 3)
    );
  }, [allEvents]);

  const upcomingEvents = useMemo(() => {
    const now = new Date();
    return allEvents
      .sort((a, b) => a.eventDate.getTime() - b.eventDate.getTime())
      .slice(0, 6);
  }, [allEvents]);

  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center">
        <h1 className="text-2xl font-bold mb-4">Loading events...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center">
        <h1 className="text-2xl font-bold mb-4">Failed to load events</h1>
        <p className="text-muted-foreground">Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero Section with Animated Gradient */}
      <section className="relative h-[90vh] min-h-[600px] w-full overflow-hidden flex items-center justify-center">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-800 to-blue-900 animate-gradient-shift z-0" />

        {/* Floating Particles */}
        <div className="absolute inset-0 opacity-20 z-10 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: `${Math.random() * 6 + 2}px`,
                height: `${Math.random() * 6 + 2}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `float ${Math.random() * 10 + 10}s linear infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-20 w-full max-w-5xl mx-auto px-4 flex flex-col items-center justify-center h-full">
          <div className="max-w-4xl text-center space-y-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 animate-fade-up leading-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200">
                Discover Amazing Events
              </span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto animate-fade-up animation-delay-200">
              Find and book tickets for concerts, sports, theater, festivals,
              and more.
            </p>

            {/* Search Form with Glass Morphism */}
            <div className="mt-12 bg-white/10 backdrop-blur-lg rounded-2xl p-8 space-y-4 border border-white/20 shadow-2xl animate-fade-up animation-delay-400">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative md:col-span-2">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/70" />
                  <Input
                    placeholder="Search events, artists, or venues..."
                    className="pl-10 bg-white/15 border-white/20 text-white placeholder:text-white/70 h-12 text-base rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
                  />
                </div>

                <Select>
                  <SelectTrigger className="bg-white/15 border-white/20 text-white h-12 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-gray-700 text-white rounded-lg">
                    {categories.map((category) => (
                      <SelectItem
                        key={category.id}
                        value={category.id}
                        className="hover:bg-gray-800"
                      >
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger className="bg-white/15 border-white/20 text-white h-12 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition">
                    <SelectValue placeholder="All Locations" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-gray-700 text-white rounded-lg">
                    {venues.map((venue) => (
                      <SelectItem
                        key={venue.id}
                        value={venue.city}
                        className="hover:bg-gray-800"
                      >
                        {venue.city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-center pt-2">
                <Button
                  className="px-8 h-12 text-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 shadow-lg rounded-lg font-semibold"
                  size="lg"
                >
                  Find Events
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden z-20">
          <svg
            className="relative block w-full h-16 md:h-24"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
              className="fill-background"
              opacity=".25"
            ></path>
            <path
              d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
              className="fill-background"
              opacity=".5"
            ></path>
            <path
              d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
              className="fill-background"
            ></path>
          </svg>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-20 relative bg-background px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-500">
                Featured Events
              </h2>
              <p className="text-muted-foreground mt-3 text-lg">
                Our handpicked selection of must-attend experiences
              </p>
            </div>
            <Button
              variant="outline"
              className="mt-4 md:mt-0 group border-blue-500 text-blue-600 hover:bg-blue-50"
              asChild
            >
              <Link href="/events" className="flex items-center gap-2">
                View All Events
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredEvents.map((event, index) => (
              <div
                key={event.id}
                className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 bg-card border border-muted"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                <EventCard event={event} variant="featured" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-500">
                Browse by Category
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Find events that match your interests and preferences
            </p>
          </div>

          <Tabs defaultValue="upcoming" className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="bg-muted/50 dark:bg-zinc-800 p-1 rounded-xl shadow-md">
                {["upcoming", "concerts", "sports", "theater", "festivals"].map(
                  (tab) => (
                    <TabsTrigger
                      key={tab}
                      value={tab}
                      className="px-6 py-2 rounded-lg data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm dark:data-[state=active]:bg-zinc-900 dark:data-[state=active]:text-white text-zinc-800 dark:text-zinc-200 font-semibold"
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </TabsTrigger>
                  )
                )}
              </TabsList>
            </div>

            <TabsContent value="upcoming" className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {upcomingEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </TabsContent>
            {/* Other tab contents would go here */}
          </Tabs>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-b from-muted/10 to-background px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-500">
                How It Works
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Get your tickets in just a few simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Search className="h-6 w-6" />,
                title: "Find Events",
                description:
                  "Browse our collection or search for specific events.",
              },
              {
                icon: <Ticket className="h-6 w-6" />,
                title: "Book Tickets",
                description:
                  "Select your seats and complete your purchase securely.",
              },
              {
                icon: <Clock className="h-6 w-6" />,
                title: "Enjoy The Event",
                description:
                  "Receive e-tickets instantly and enjoy the experience.",
              },
            ].map((step, index) => (
              <div
                key={index}
                className="bg-card p-10 rounded-2xl border border-muted shadow-md hover:shadow-xl transition-shadow duration-300 group flex flex-col items-center text-center"
              >
                <div className="h-16 w-16 flex items-center justify-center rounded-full bg-primary/10 text-primary mb-6 group-hover:bg-primary/20 transition-colors duration-300 text-3xl">
                  {step.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-6">
              Ready for Your Next Adventure?
            </h2>
            <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Join our community of event enthusiasts and never miss out on
              unforgettable experiences.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                size="lg"
                variant="secondary"
                className="px-8 h-14 text-lg shadow-lg rounded-lg font-semibold"
                asChild
              >
                <Link href="/events">Browse Events</Link>
              </Button>
              <Button
                size="lg"
                className="px-8 h-14 text-lg bg-white text-blue-600 hover:bg-white/90 shadow-lg rounded-lg font-semibold"
                asChild
              >
                <Link href="/auth/register">Sign Up Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
