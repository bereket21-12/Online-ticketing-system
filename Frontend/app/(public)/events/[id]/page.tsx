"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  CalendarDays,
  ChevronLeft,
  MapPin,
  Share,
  Star,
  Ticket,
  Users,
} from "lucide-react";
import {
  Event,
  TicketType,
  TicketTypeEnum,
  Venue,
  Category,
} from "@/lib/types";

import useFetchEntity from "@/hooks/useFetchEntity";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";
import { useSession } from "next-auth/react";

export default function EventPage({ params }: { params: Promise<{ id: string }> }) {
  // Unwrap the params promise
  const { id } = use(params);
  const router = useRouter();
  const [selectedTicketType, setSelectedTicketType] = useState<string | null>(
    null
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [isClient, setIsClient] = useState(false);
  const { data: session, status } = useSession();

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Fetch event detail from backend
  const {
    data: eventData,
    isLoading,
    error,
  } = useFetchEntity<any>(`event/${id}`);

  // Map backend data to Event type
  const event: Event | undefined = eventData
    ? {
        id: String(eventData.id),
        title: eventData.name,
        description: eventData.description,
        imageUrl: eventData.image,
        eventDate: new Date(eventData.eventDate),
        categoryId: String(eventData.categoryId),
        category: eventData.category
          ? { id: String(eventData.category.id), name: eventData.category.name }
          : undefined,
        venueId: String(eventData.venueId),
        venue: eventData.venue
          ? {
              id: String(eventData.venue.id),
              name: eventData.venue.name,
              address: eventData.venue.address,
              city: eventData.venue.city || eventData.location || "",
              state: eventData.venue.state || "",
              postalCode: eventData.venue.postalCode || "",
              country: eventData.venue.country || "",
              capacity: eventData.venue.capacity || 0,
            }
          : undefined,
        ticketTypes: eventData.ticketTypes || [],
        totalTickets: eventData.totalTickets || 0,
        soldTickets: eventData.soldTickets || 0,
        isFeatured: eventData.isFeatured || false,
        createdAt: new Date(eventData.createdAt),
        updatedAt: new Date(eventData.updatedAt),
      }
    : undefined;

  if (isLoading) {
    return (
      <div className="container py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Loading event...</h1>
      </div>
    );
  }
  if (error || !event) {
    return (
      <div className="container py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Event Not Found</h1>
        <p className="text-muted-foreground mb-8">
          The event you're looking for doesn't exist or has been removed.
        </p>
        <Button asChild>
          <Link href="/events">Browse Other Events</Link>
        </Button>
      </div>
    );
  }

  // Only define these if event is defined
  const soldPercentage = event
    ? Math.round((event.soldTickets / event.totalTickets) * 100)
    : 0;
  const isAlmostSoldOut = soldPercentage >= 75;
  const isSoldOut = soldPercentage >= 99;

  const handleTicketSelect = (ticketTypeId: string): void => {
    setSelectedTicketType(ticketTypeId);
  };

  const handleQuantityChange = (value: number): void => {
    if (value >= 1 && value <= 10) {
      setQuantity(value);
    }
  };

  const calculateTotal = (): number => {
    if (!selectedTicketType || !event) return 0;
    const ticketType = event.ticketTypes.find(
      (t: TicketType) => t.id === selectedTicketType
    );
    return ticketType ? ticketType.price * quantity : 0;
  };

  const handleCheckout = () => {
    if (!selectedTicketType || !isClient || !event) return;
    // If not logged in, redirect to login
    if (!session) {
      router.push("/auth/login");
      return;
    }
    localStorage.setItem(
      "checkoutDetails",
      JSON.stringify({
        eventId: event.id,
        ticketTypeId: selectedTicketType,
        quantity: quantity,
      })
    );
    router.push(`/events/${event.id}/checkout`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative">
        <AspectRatio ratio={21 / 9} className="md:h-[400px]">
          <img
            src={event.imageUrl}
            alt={event.title}
            className="object-cover w-full h-full brightness-75 rounded-b-2xl"
          />
        </AspectRatio>
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent rounded-b-2xl"></div>
        <div className="container">
          <div className="absolute bottom-8 pl-32">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <Badge variant="secondary">{event.category?.name}</Badge>
                <h1 className="text-3xl md:text-4xl font-extrabold text-white drop-shadow-lg">
                  {event.title}
                </h1>
                <div className="flex flex-wrap gap-4 text-sm text-white/90">
                  <div className="flex items-center gap-1">
                    <CalendarDays className="h-4 w-4" />
                    {format(new Date(event.eventDate), "EEE, MMMM d, yyyy")}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {event.venue?.name}, {event.venue?.city}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container py-10 pl-32">
        <div className="flex flex-col md:flex-row gap-10">
          {/* Main Content */}
          <div className="flex-1">
            <Link
              href="/events"
              className="flex items-center text-sm text-muted-foreground mb-6 hover:text-primary transition-colors"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Back to Events
            </Link>
            <Tabs defaultValue="details">
              <TabsList className="mb-4 bg-muted/50 p-1 rounded-xl shadow">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="venue">Venue Info</TabsTrigger>
                <TabsTrigger value="tickets">Tickets</TabsTrigger>
              </TabsList>
              <TabsContent value="details" className="space-y-4">
                <div className="prose prose-neutral dark:prose-invert max-w-none">
                  <h2 className="text-xl font-semibold">About This Event</h2>
                  <p>{event.description}</p>
                  <h3 className="text-lg font-medium mt-6">Event Highlights</h3>
                  <ul>
                    <li>Doors open one hour before the event starts</li>
                    <li>
                      Experience the event with fans from around the world
                    </li>
                    <li>VIP packages available with exclusive access</li>
                    <li>Food and drinks available for purchase</li>
                  </ul>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button variant="outline" size="sm">
                      <Share className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                    <Button variant="outline" size="sm">
                      <Star className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="venue" className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-4">
                    Venue Information
                  </h2>
                  <div className="border rounded-xl overflow-hidden mb-6 shadow">
                    <div className="h-[300px] bg-muted">
                      <iframe
                        width="100%"
                        height="100%"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.3060153225!2d-74.25987701513004!3d40.69767006766623!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1605738914128!5m2!1sen!2s"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                      ></iframe>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <h3 className="font-medium">Address</h3>
                      <p className="text-muted-foreground">
                        {event.venue?.name}
                        <br />
                        {event.venue?.address}
                        <br />
                        {event.venue?.city}, {event.venue?.state}{" "}
                        {event.venue?.postalCode}
                        <br />
                        {event.venue?.country}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-medium">Amenities</h3>
                      <ul className="text-muted-foreground space-y-1">
                        <li>- Parking available</li>
                        <li>- Wheelchair accessible</li>
                        <li>- Food and beverages</li>
                        <li>- Restrooms</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <Separator />
                <div>
                  <h3 className="font-medium mb-2">Getting There</h3>
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      <strong>Public Transportation:</strong> Multiple subway
                      and bus lines available within walking distance.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <strong>Parking:</strong> Limited parking available at
                      venue. Multiple parking garages within 2 blocks.
                    </p>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="tickets" className="space-y-6">
                <h2 className="text-xl font-semibold mb-4">
                  Available Tickets
                </h2>
                <div className="space-y-4">
                  {event.ticketTypes.map((ticketType) => {
                    const isAvailable =
                      ticketType.quantity > ticketType.soldQuantity;
                    const remaining =
                      ticketType.quantity - ticketType.soldQuantity;
                    const isLimited = remaining <= 20;
                    return (
                      <div
                        key={ticketType.id}
                        className={`border rounded-xl p-4 transition-colors shadow-sm ${
                          selectedTicketType === ticketType.id
                            ? "border-primary bg-primary/5"
                            : "border-border"
                        } ${!isAvailable ? "opacity-60" : "hover:shadow-md"}`}
                      >
                        <div className="flex flex-col sm:flex-row justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold">
                                {ticketType.name}
                              </h3>
                              {ticketType.type === TicketTypeEnum.VIP && (
                                <Badge>VIP</Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              {ticketType.description ||
                                "Standard entry to the event"}
                            </p>
                            <div className="flex items-center gap-2 text-sm">
                              <div
                                className={`flex items-center gap-1 ${
                                  isLimited
                                    ? "text-orange-500"
                                    : "text-muted-foreground"
                                }`}
                              >
                                <Ticket className="h-3 w-3" />
                                {isAvailable
                                  ? isLimited
                                    ? `Only ${remaining} left`
                                    : "Available"
                                  : "Sold Out"}
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-end mt-4 sm:mt-0">
                            <div className="text-lg font-semibold">
                              ${ticketType.price}
                            </div>
                            <div className="mt-2">
                              <Button
                                variant={
                                  selectedTicketType === ticketType.id
                                    ? "default"
                                    : "outline"
                                }
                                size="sm"
                                disabled={!isAvailable}
                                onClick={() =>
                                  handleTicketSelect(ticketType.id)
                                }
                              >
                                {selectedTicketType === ticketType.id
                                  ? "Selected"
                                  : "Select"}
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </TabsContent>
            </Tabs>
          </div>
          {/* Sidebar */}
          <div className="w-full md:w-80 mt-10 md:mt-0">
            <div className="bg-card border rounded-2xl shadow-lg sticky top-24">
              <div className="p-8">
                <h3 className="text-lg font-semibold mb-4">Get Tickets</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">
                      Select Ticket Type
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      {event.ticketTypes.map((ticketType) => {
                        const isAvailable =
                          ticketType.quantity > ticketType.soldQuantity;
                        return (
                          <button
                            key={ticketType.id}
                            className={`p-3 text-left rounded-lg border transition-colors ${
                              selectedTicketType === ticketType.id
                                ? "border-primary bg-primary/5"
                                : "border-input"
                            } ${
                              !isAvailable
                                ? "opacity-60 cursor-not-allowed"
                                : "hover:bg-accent"
                            }`}
                            onClick={() =>
                              isAvailable && handleTicketSelect(ticketType.id)
                            }
                            disabled={!isAvailable}
                          >
                            <div className="flex justify-between items-start">
                              <div>
                                <div className="font-medium">
                                  {ticketType.name}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  ${ticketType.price}
                                </div>
                              </div>
                              {!isAvailable && (
                                <span className="text-xs bg-muted px-2 py-1 rounded-full">
                                  Sold Out
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  {selectedTicketType && (
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Quantity
                      </label>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleQuantityChange(quantity - 1)}
                          disabled={quantity <= 1}
                        >
                          -
                        </Button>
                        <span className="w-8 text-center">{quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleQuantityChange(quantity + 1)}
                          disabled={quantity >= 10}
                        >
                          +
                        </Button>
                      </div>
                    </div>
                  )}
                  {selectedTicketType && (
                    <div className="border-t pt-4 mt-4">
                      <div className="flex justify-between mb-2">
                        <span className="text-muted-foreground">Price</span>
                        <span>
                          $
                          {event.ticketTypes.find(
                            (t) => t.id === selectedTicketType
                          )?.price || 0}{" "}
                          x {quantity}
                        </span>
                      </div>
                      <div className="flex justify-between mb-2">
                        <span className="text-muted-foreground">
                          Service Fee
                        </span>
                        <span>${(calculateTotal() * 0.1).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between font-semibold text-lg">
                        <span>Total</span>
                        <span>${(calculateTotal() * 1.1).toFixed(2)}</span>
                      </div>
                    </div>
                  )}
                  <Button
                    disabled={!selectedTicketType}
                    className="w-full rounded-lg text-lg font-semibold h-12 mt-2"
                    size="lg"
                    onClick={handleCheckout}
                  >
                    {selectedTicketType ? "Checkout" : "Select Tickets"}
                  </Button>
                </div>
                <div className="mt-6 text-center text-xs text-muted-foreground">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Users className="h-3 w-3" />
                    <span>
                      {isAlmostSoldOut ? (
                        <span className="text-orange-500">
                          {soldPercentage}% sold
                        </span>
                      ) : (
                        <span>{soldPercentage}% sold</span>
                      )}
                    </span>
                  </div>
                  <p>Secure checkout • Instant confirmation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
