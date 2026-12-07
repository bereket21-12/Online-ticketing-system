"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import EventForm from "@/components/events/EventForm";
import { Event } from "@/lib/types";
import useFetchEntity from "@/hooks/useFetchEntity";
import useUpdateEntityById from "@/hooks/useUpdateEntityById";

export default async function UpdateEventPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const resolvedParams = await params;
  const router = useRouter();
  const { data: event, isLoading: loading } = useFetchEntity<Event>(
    `event/${resolvedParams.eventId}`
  );
  const updateEvent = useUpdateEntityById<FormData>("event");

  const handleSubmit = (data: any) => {
    const formData = new FormData();
    formData.append("name", data.title);
    formData.append("description", data.description);
    formData.append("eventDate", data.eventDateTime.toISOString());
    formData.append("categoryId", data.categoryId);
    formData.append("venueId", data.venueId);
    formData.append("location", data.location);
    if (data.imageFile) {
      formData.append("image", data.imageFile);
    }
    if (event?.id) {
      updateEvent.mutate(
        { id: event.id, formData },
        {
          onSuccess: handleSuccess,
        }
      );
    }
  };

  const handleSuccess = () => {
    router.push("/admin/events");
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!event) {
    return <div>Event not found</div>;
  }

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
          <h1 className="text-3xl font-bold tracking-tight">Update Event</h1>
          <p className="text-muted-foreground">Modify the event details</p>
        </div>
      </div>

      <Separator className="my-6" />

      <div className="max-w-5xl mx-auto">
        <EventForm
          event={event}
          onSubmit={handleSubmit}
          onSuccess={handleSuccess}
        />
      </div>
    </div>
  );
}
