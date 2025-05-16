import Link from "next/link";
import { formatDistance } from "date-fns";
import { CalendarDays, MapPin, Users } from "lucide-react";
import { formatEventDate } from "@/lib/dummy-data";
import { Event } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";

interface EventCardProps {
  event: Event;
  variant?: "default" | "featured";
}

export default function EventCard({
  event,
  variant = "default",
}: EventCardProps) {
  const isFeatured = variant === "featured";

  // Validate eventDate
  let timeToEvent = "";
  if (event.eventDate) {
    const eventDateObj = new Date(event.eventDate);
    if (!isNaN(eventDateObj.getTime())) {
      timeToEvent = formatDistance(eventDateObj, new Date(), {
        addSuffix: true,
      });
    } else {
      timeToEvent = "Invalid date";
    }
  } else {
    timeToEvent = "Date not set";
  }

  const soldPercentage = Math.round(
    (event.soldTickets / event.totalTickets) * 100
  );

  // Calculate lowest price from ticket types
  const lowestPrice =
    event.ticketTypes && event.ticketTypes.length > 0
      ? event.ticketTypes.reduce(
          (min, ticket) => (ticket.price < min ? ticket.price : min),
          event.ticketTypes[0].price
        )
      : 0;

  return (
    <Card
      className={`overflow-hidden transition-all duration-300 hover:shadow-md ${
        isFeatured ? "border-primary/20" : ""
      }`}
    >
      <div className="relative">
        <AspectRatio ratio={16 / 9}>
          <img
            src={event.imageUrl}
            alt={event.title}
            className="object-cover w-full h-full"
          />
        </AspectRatio>
        {isFeatured && (
          <div className="absolute top-2 right-2">
            <Badge
              variant="default"
              className="bg-primary text-primary-foreground"
            >
              Featured
            </Badge>
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-4">
          <div className="flex justify-between items-end">
            <Badge
              variant="outline"
              className="bg-background/80 backdrop-blur-sm"
            >
              {event.category?.name}
            </Badge>
            <div className="text-sm font-medium text-primary-foreground bg-primary/90 px-3 py-1 rounded-full backdrop-blur-sm">
              From ${lowestPrice.toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      <CardHeader className="p-4 pb-2">
        <CardTitle className="line-clamp-1 text-xl">
          <Link
            href={`/events/${event.id}`}
            className="hover:text-primary transition-colors"
          >
            {event.title}
          </Link>
        </CardTitle>
        <CardDescription className="flex items-center gap-1 text-xs">
          <CalendarDays className="h-3 w-3" />
          {event.eventDate ? formatEventDate(event.eventDate) : "No date"}
        </CardDescription>
      </CardHeader>

      <CardContent className="p-4 pt-2 pb-2">
        <div className="flex items-center gap-1 text-muted-foreground text-xs mb-2">
          <MapPin className="h-3 w-3" />
          {event.venue?.name}, {event.venue?.city}
        </div>
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {event.description}
        </p>
      </CardContent>

      <CardFooter className="p-4 pt-2 flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <Users className="h-3 w-3" />
          <span>
            {soldPercentage >= 75 ? (
              <span className="text-destructive">{soldPercentage}% sold</span>
            ) : (
              <span>{soldPercentage}% sold</span>
            )}
          </span>
        </div>
        <div>{timeToEvent}</div>
      </CardFooter>
    </Card>
  );
}
