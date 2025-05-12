"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import EventForm from "@/components/events/EventForm";

export default function CreateEventPage() {
  const router = useRouter();
  
  const handleSubmit = (data: any) => {
    // In a real app, this would send data to the server
    console.log("Submit data:", data);
    
    // Then redirect to events list
    router.push("/admin/events");
  };
  
  return (
    <div className="container py-8">
      <div className="flex items-center mb-6">
        <Button variant="ghost" size="sm" className="mr-2" asChild>
          <Link href="/admin/events">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Create New Event</h1>
          <p className="text-muted-foreground">
            Add a new event to your ticketing platform
          </p>
        </div>
      </div>
      
      <Separator className="my-6" />
      
      <div className="max-w-5xl mx-auto">
        <EventForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
}