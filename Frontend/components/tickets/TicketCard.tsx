"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Ticket } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CalendarDays, Check, Clock, MapPin } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface TicketCardProps {
  ticket: Ticket;
}

export default function TicketCard({ ticket }: TicketCardProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Generate a random QR code (in a real app, this would be from the backend)
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${ticket.barcode}`;
  
  return (
    <Card className={cn(
      "overflow-hidden transition-all duration-300 hover:shadow-md",
      ticket.isUsed ? "border-muted bg-muted/50" : "border-primary/20"
    )}>
      <CardHeader className="p-4 pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="line-clamp-1 text-lg">
              {ticket.event?.title}
            </CardTitle>
             <CardDescription className="flex items-center gap-1 text-xs mt-1">
               <CalendarDays className="h-3 w-3" />
               {ticket.event && format(new Date(ticket.event.eventDate), "EEEE, MMMM d, yyyy")} • {ticket.event?.eventDate && format(new Date(ticket.event.eventDate), "HH:mm")}
             </CardDescription>
          </div>
          <div className={cn(
            "px-3 py-1 rounded-full text-xs font-medium",
            ticket.isUsed 
              ? "bg-muted text-muted-foreground"
              : "bg-primary/10 text-primary"
          )}>
            {ticket.isUsed ? "Used" : "Valid"}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-4 pt-2 pb-2">
        <div className="flex items-center gap-1 text-muted-foreground text-xs mb-2">
          <MapPin className="h-3 w-3" />
          {ticket.event?.venue?.name}, {ticket.event?.venue?.city}
        </div>
        
        <div className="flex justify-between items-center mt-3">
          <div>
            <p className="text-sm font-medium">
              {ticket.ticketType?.name}
            </p>
            <p className="text-xs text-muted-foreground">
              ${ticket.ticketType?.price.toFixed(2)}
            </p>
          </div>
          <div className="text-xs flex items-center gap-1 text-muted-foreground">
            <Clock className="h-3 w-3" />
            Purchased: {format(new Date(ticket.purchaseDate), "MMM d, yyyy")}
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-2 flex justify-between">
        <p className="text-xs font-mono text-muted-foreground">
          {ticket.barcode}
        </p>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm">
              View Ticket
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Ticket Details</DialogTitle>
              <DialogDescription>
                Show this QR code at the venue entrance.
              </DialogDescription>
            </DialogHeader>
            
            <div className="flex flex-col items-center space-y-4 my-4">
              <div className="relative p-2 border border-border rounded-lg bg-white">
                <img src={qrCodeUrl} alt="Ticket QR Code" className="w-64 h-64" />
                {ticket.isUsed && (
                  <div className="absolute inset-0 flex items-center justify-center bg-background/80 rounded-lg">
                    <div className="bg-destructive text-destructive-foreground rounded-full p-2">
                      <Check className="h-8 w-8" />
                    </div>
                    <span className="absolute bottom-4 font-semibold text-lg">Ticket Used</span>
                  </div>
                )}
              </div>
              
              <div className="text-center">
                <h3 className="font-bold text-lg">{ticket.event?.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {ticket.event && format(new Date(ticket.event.eventDate), "EEEE, MMMM d, yyyy")} • {ticket.event?.eventDate && format(new Date(ticket.event.eventDate), "HH:mm")}
                </p>
                <p className="text-muted-foreground text-sm">
                  {ticket.event?.venue?.name}, {ticket.event?.venue?.city}
                </p>
                
                <div className="mt-4 border-t border-border pt-4">
                  <p className="font-medium">{ticket.ticketType?.name}</p>
                  <p className="text-sm text-muted-foreground">Barcode: {ticket.barcode}</p>
                </div>
              </div>
            </div>
            
            <DialogFooter>
              <Button onClick={() => setIsDialogOpen(false)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}