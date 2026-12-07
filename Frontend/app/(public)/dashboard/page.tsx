"use client";

import Link from "next/link";
import { useState } from "react";
import { format } from "date-fns";
import { tickets, getUserTickets } from "@/lib/dummy-data";
import { users } from "@/lib/dummy-data";
import { Ticket } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  BarChart,
  Calendar,
  Clock,
  Edit,
  TicketIcon,
  User as UserIcon,
} from "lucide-react";
import TicketCard from "@/components/tickets/TicketCard";

export default function DashboardPage() {
  // In a real app, this would come from auth context
  const currentUser = users[1];
  const userTickets = getUserTickets(currentUser.id);

  // Filter tickets by status
  const upcomingTickets = userTickets.filter(
    (ticket) =>
      !ticket.isUsed && new Date(ticket.event?.eventDate || "") >= new Date()
  );

  const pastTickets = userTickets.filter(
    (ticket) => ticket.isUsed || new Date(ticket.event?.eventDate || "") < new Date()
  );

  return (
    <div className="container py-8">
      <div className="grid grid-cols-1 md:grid-cols-7 gap-8">
        {/* Sidebar */}
        <div className="md:col-span-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Profile</CardTitle>
              <CardDescription>Your account information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center mb-6 mt-2">
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <UserIcon className="h-12 w-12 text-primary" />
                </div>
                <h3 className="font-medium text-lg">{currentUser.name}</h3>
                <p className="text-muted-foreground text-sm">
                  {currentUser.email}
                </p>
                <Badge className="mt-2">Member</Badge>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4 flex flex-col items-center justify-center text-center">
                    <TicketIcon className="h-5 w-5 text-primary mb-1" />
                    <div className="text-2xl font-bold">
                      {userTickets.length}
                    </div>
                    <div className="text-xs text-muted-foreground">Tickets</div>
                  </Card>

                  <Card className="p-4 flex flex-col items-center justify-center text-center">
                    <Calendar className="h-5 w-5 text-primary mb-1" />
                    <div className="text-2xl font-bold">
                      {upcomingTickets.length}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Upcoming
                    </div>
                  </Card>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="text-sm font-medium">Phone</div>
                    <div className="text-sm text-muted-foreground">
                      {currentUser.phone || "Not provided"}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm font-medium">City</div>
                    <div className="text-sm text-muted-foreground">
                      {currentUser.city || "Not provided"}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-sm font-medium">Member Since</div>
                    <div className="text-sm text-muted-foreground">
                      {format(new Date(currentUser.createdAt), "MMMM d, yyyy")}
                    </div>
                  </div>
                </div>

                <Button variant="outline" size="sm" className="w-full" asChild>
                  <Link href="/dashboard/settings">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="md:col-span-5">
          <h1 className="text-3xl font-bold tracking-tight mb-6">
            My Dashboard
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="bg-primary text-primary-foreground">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {upcomingTickets.length}
                </div>
                <p className="text-primary-foreground/80 text-sm mt-1">
                  Events you will attend
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Spent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  $
                  {userTickets
                    .reduce((total, ticket) => {
                      return total + (ticket.ticketType?.price || 0);
                    }, 0)
                    .toFixed(2)}
                </div>
                <p className="text-muted-foreground text-sm mt-1">
                  On tickets this year
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Next Event
                </CardTitle>
              </CardHeader>
              <CardContent>
                {upcomingTickets.length > 0 ? (
                  <>
                    <div className="text-sm font-semibold line-clamp-1">
                      {upcomingTickets[0].event?.title}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                      <Calendar className="h-3 w-3" />
                      {upcomingTickets[0].event &&
                        format(
                          new Date(upcomingTickets[0].event.eventDate),
                          "MMM d, yyyy"
                        )}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {upcomingTickets[0].event?.eventDate &&
                        format(new Date(upcomingTickets[0].event.eventDate), "HH:mm")}
                    </div>
                  </>
                ) : (
                  <div className="text-muted-foreground text-sm">
                    No upcoming events
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Activity Overview</h2>
            </div>
            <Card>
              <CardContent className="p-6">
                <div className="h-[200px] flex items-center justify-center bg-muted/20 rounded-md">
                  <div className="text-center space-y-2">
                    <BarChart className="h-10 w-10 text-muted-foreground/60 mx-auto" />
                    <div className="text-lg font-medium">Ticket Activity</div>
                    <p className="text-sm text-muted-foreground">
                      Your ticket purchasing activity will appear here
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">My Tickets</h2>
              <Button variant="outline" size="sm" asChild>
                <Link href="/events">Find Events</Link>
              </Button>
            </div>

            <Tabs defaultValue="upcoming">
              <TabsList className="mb-4">
                <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                <TabsTrigger value="past">Past Events</TabsTrigger>
              </TabsList>

              <TabsContent value="upcoming" className="mt-0 space-y-4">
                {upcomingTickets.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4">
                    {upcomingTickets.map((ticket) => (
                      <TicketCard key={ticket.id} ticket={ticket} />
                    ))}
                  </div>
                ) : (
                  <Card className="p-8 text-center">
                    <div className="space-y-3">
                      <TicketIcon className="h-12 w-12 text-muted-foreground/60 mx-auto" />
                      <h3 className="text-lg font-medium">
                        No Upcoming Tickets
                      </h3>
                      <p className="text-muted-foreground">
                        You don't have any upcoming events. Browse events to
                        find something you'll love!
                      </p>
                      <Button className="mt-4" asChild>
                        <Link href="/events">Find Events</Link>
                      </Button>
                    </div>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="past" className="mt-0 space-y-4">
                {pastTickets.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4">
                    {pastTickets.map((ticket) => (
                      <TicketCard key={ticket.id} ticket={ticket} />
                    ))}
                  </div>
                ) : (
                  <Card className="p-8 text-center">
                    <div className="space-y-3">
                      <Clock className="h-12 w-12 text-muted-foreground/60 mx-auto" />
                      <h3 className="text-lg font-medium">No Past Events</h3>
                      <p className="text-muted-foreground">
                        You haven't attended any events yet. Check back after
                        your first event!
                      </p>
                    </div>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
