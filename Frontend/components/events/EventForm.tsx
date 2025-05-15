"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Category, Event, Venue } from "@/lib/types";
import { EventFormValues, eventFormSchema } from "@/lib/schema/eventFormSchema";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import useFetchEntity from "@/hooks/useFetchEntity";
import useCreateEntity from "@/hooks/useCreateEntity";

interface EventFormProps {
  event?: Event;
  onSubmit?: (data: EventFormValues) => void; // Make onSubmit optional
  onSuccess?: () => void; // Add success callback
}

export default function EventForm({
  event,
  onSubmit,
  onSuccess,
}: EventFormProps) {
  const {
    data: categories = [],
    isLoading: categoryLoading,
    error: categoryError,
  } = useFetchEntity<Category[]>("category");

  const {
    data: venues = [],
    isLoading: venueLoading,
    error: venueError,
  } = useFetchEntity<Venue[]>("venue");

  const { mutate: createEvent, isPending: isCreating } =
    useCreateEntity("event");

  const form = useForm<EventFormValues>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: event
      ? {
          title: event.title,
          description: event.description,
          imageFile: undefined,
          eventDateTime: event.eventDate,
          categoryId: event.categoryId.toString(),
          venueId: event.venueId.toString(),
          isFeatured: event.isFeatured,
        }
      : {
          title: "",
          description: "",
          imageFile: undefined,
          eventDateTime: new Date(),
          categoryId: "",
          venueId: "",
          isFeatured: false,
        },
  });

  function handleSubmit(data: EventFormValues) {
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

    if (onSubmit) {
      onSubmit(data);
    } else {
      createEvent(formData, {
        onSuccess: () => {
          form.reset();
          onSuccess?.();
        },
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Event Title</FormLabel>
                <FormControl>
                  <Input placeholder="Enter event title" {...field} />
                </FormControl>
                <FormDescription>
                  This will be the main title of your event.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea placeholder="Describe your event" {...field} />
                </FormControl>
                <FormDescription>
                  Provide details about what attendees can expect.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="eventDateTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Event Date</FormLabel>
                <FormControl>
                  <Input
                    type="date"
                    value={
                      field.value
                        ? new Date(field.value).toISOString().slice(0, 10)
                        : ""
                    }
                    onChange={(e) => {
                      const dateValue = e.target.value
                        ? new Date(e.target.value + "T00:00:00")
                        : undefined;
                      field.onChange(dateValue);
                    }}
                    onBlur={field.onBlur}
                    name={field.name}
                    ref={field.ref}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Location</FormLabel>
                <FormControl>
                  <Input placeholder="Enter event location" {...field} />
                </FormControl>
                <FormDescription>
                  Specify the location of the event.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="imageFile"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Event Image</FormLabel>
                <FormControl>
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) => field.onChange(e.target.files?.[0])}
                  />
                </FormControl>
                <FormDescription>
                  Upload an image for your event.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="categoryId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category">
                        {categories.find((c) => c.id.toString() === field.value)
                          ?.name || "Select a category"}
                      </SelectValue>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categories.map((category: Category) => (
                      <SelectItem
                        key={category.id}
                        value={category.id.toString()}
                      >
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="venueId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Venue</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a venue">
                        {venues.find((v) => v.id.toString() === field.value)
                          ?.name || "Select a venue"}
                      </SelectValue>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {venues.map((venue: Venue) => (
                      <SelectItem key={venue.id} value={venue.id.toString()}>
                        {venue.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex justify-end space-x-4">
          <Button variant="outline" type="button">
            Cancel
          </Button>
          <Button type="submit" disabled={isCreating}>
            {event
              ? "Update Event"
              : isCreating
              ? "Creating..."
              : "Create Event"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
