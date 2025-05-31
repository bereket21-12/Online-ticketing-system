"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { events } from "@/lib/dummy-data";
import { format } from "date-fns";

export default function CheckoutPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  // Get event details from URL params
  const event = events.find((e) => e.id === params.id);

  // Get ticket details from localStorage
  const ticketDetails =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("checkoutDetails") || "{}")
      : {};

  if (!event || !ticketDetails.ticketTypeId) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] py-16 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-4">
          Invalid Checkout Session
        </h1>
        <p className="text-muted-foreground mb-8 text-lg">
          Please select tickets before proceeding to checkout.
        </p>
        <Button asChild size="lg" className="rounded-lg px-8">
          <Link href="/events">Browse Events</Link>
        </Button>
      </div>
    );
  }

  const selectedTicketType = event.ticketTypes.find(
    (t) => t.id === ticketDetails.ticketTypeId
  );
  const quantity = ticketDetails.quantity || 1;
  const subtotal = selectedTicketType ? selectedTicketType.price * quantity : 0;
  const serviceFee = subtotal * 0.1;
  const total = subtotal + serviceFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsLoading(false);
      localStorage.removeItem("checkoutDetails");
      router.push("/dashboard");
    }, 2000);
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-4 md:px-8">
      <Button variant="ghost" size="sm" className="mb-6" asChild>
        <Link href={`/events/${event.id}`}>
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back to Event
        </Link>
      </Button>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Checkout Form */}
        <div className="bg-card border rounded-2xl shadow-lg p-8">
          <h1 className="text-3xl font-extrabold tracking-tight mb-2">
            Checkout
          </h1>
          <p className="text-muted-foreground mb-6 text-lg">
            Complete your purchase to secure your tickets
          </p>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-xl font-semibold">Payment Information</h2>
              <div className="space-y-2">
                <Label htmlFor="cardName">Name on Card</Label>
                <Input
                  id="cardName"
                  placeholder="John Doe"
                  required
                  className="rounded-lg"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cardNumber">Card Number</Label>
                <Input
                  id="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  pattern="[0-9\s]{13,19}"
                  required
                  className="rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input
                    id="expiry"
                    placeholder="MM/YY"
                    pattern="(0[1-9]|1[0-2])\/([0-9]{2})"
                    required
                    className="rounded-lg"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvc">CVC</Label>
                  <Input
                    id="cvc"
                    placeholder="123"
                    pattern="[0-9]{3,4}"
                    required
                    className="rounded-lg"
                  />
                </div>
              </div>
            </div>
            <Separator />
            <div className="space-y-6">
              <h2 className="text-xl font-semibold">Billing Address</h2>
              <div className="space-y-2">
                <Label htmlFor="address">Street Address</Label>
                <Input
                  id="address"
                  placeholder="123 Main St"
                  required
                  className="rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    placeholder="New York"
                    required
                    className="rounded-lg"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="postalCode">Postal Code</Label>
                  <Input
                    id="postalCode"
                    placeholder="10001"
                    required
                    className="rounded-lg"
                  />
                </div>
              </div>
            </div>
            <Button
              type="submit"
              className="w-full rounded-lg text-lg font-semibold flex items-center justify-center gap-2 h-14"
              size="lg"
              disabled={isLoading}
            >
              <CreditCard className="h-5 w-5 mr-2" />
              {isLoading ? "Processing..." : `Pay $${total.toFixed(2)}`}
            </Button>
          </form>
        </div>
        {/* Order Summary */}
        <div>
          <div className="bg-card border rounded-2xl shadow-lg p-8 sticky top-24">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-24 h-24 rounded-xl overflow-hidden border">
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{event.title}</h3>
                  <p className="text-sm text-muted-foreground mb-1">
                    {format(new Date(event.date), "EEEE, MMMM d, yyyy")} •{" "}
                    {event.time}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {event.venue?.name}, {event.venue?.city}
                  </p>
                </div>
              </div>
              <Separator />
              <div>
                <div className="flex justify-between mb-2 text-base">
                  <span>{selectedTicketType?.name}</span>
                  <span>x{quantity}</span>
                </div>
                <div className="text-sm text-muted-foreground mb-4">
                  ${selectedTicketType?.price.toFixed(2)} each
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Service Fee</span>
                    <span>${serviceFee.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
