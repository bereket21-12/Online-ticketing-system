"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Calendar as CalendarIcon, Clock } from "lucide-react";
import { format } from "date-fns";
import { categories, venues } from "@/lib/dummy-data";
import { Event, TicketTypeEnum } from "@/lib/types";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// Form schema using zod
const eventFormSchema = z.object({
  title: z.string().min(2, { message: "Title must be at least 2 characters." }),
  description: z.string().min(10, { message: "Description must be at least 10 characters." }),
  imageUrl: z.string().url({ message: "Please enter a valid URL." }),
  date: z.date(),
  time: z.string(),
  categoryId: z.string({ required_error: "Please select a category." }),
  venueId: z.string({ required_error: "Please select a venue." }),
  isFeatured: z.boolean().default(false),
  ticketTypes: z.array(z.object({
    type: z.enum([TicketTypeEnum.VIP, TicketTypeEnum.GENERAL_ADMISSION, TicketTypeEnum.OTHER]),
    name: z.string().min(2, { message: "Ticket name is required." }),
    description: z.string().optional(),
    price: z.number().min(0, { message: "Price must be a positive number." }),
    quantity: z.number().min(1, { message: "Quantity must be at least 1." }),
  })).min(1, { message: "At least one ticket type is required." }),
});

type EventFormValues = z.infer<typeof eventFormSchema>;

interface EventFormProps {
  event?: Event;
  onSubmit: (data: EventFormValues) => void;
}

export default function EventForm({ event, onSubmit }: EventFormProps) {
  const [ticketTypes, setTicketTypes] = useState([
    {
      type: TicketTypeEnum.GENERAL_ADMISSION,
      name: "General Admission",
      description: "",
      price: 0,
      quantity: 100,
    }
  ]);

  // Initialize form with default values or existing event data
  const form = useForm<EventFormValues>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: event ? {
      title: event.title,
      description: event.description,
      imageUrl: event.imageUrl,
      date: new Date(event.date),
      time: event.time,
      categoryId: event.categoryId,
      venueId: event.venueId,
      isFeatured: event.isFeatured,
      ticketTypes: event.ticketTypes.map(ticket => ({
        type: ticket.type,
        name: ticket.name,
        description: ticket.description || "",
        price: ticket.price,
        quantity: ticket.quantity,
      })),
    } : {
      title: "",
      description: "",
      imageUrl: "",
      date: new Date(),
      time: "19:00",
      categoryId: "",
      venueId: "",
      isFeatured: false,
      ticketTypes: ticketTypes,
    },
  });

  // Add a new ticket type
  const addTicketType = () => {
    const newTicketType = {
      type: TicketTypeEnum.GENERAL_ADMISSION,
      name: "Ticket",
      description: "",
      price: 0,
      quantity: 100,
    };
    
    setTicketTypes([...ticketTypes, newTicketType]);
    
    const currentTicketTypes = form.getValues("ticketTypes") || [];
    form.setValue("ticketTypes", [...currentTicketTypes, newTicketType]);
  };

  // Remove a ticket type
  const removeTicketType = (index: number) => {
    const newTicketTypes = [...ticketTypes];
    newTicketTypes.splice(index, 1);
    setTicketTypes(newTicketTypes);
    
    const currentTicketTypes = form.getValues("ticketTypes");
    const updatedTicketTypes = [...currentTicketTypes];
    updatedTicketTypes.splice(index, 1);
    form.setValue("ticketTypes", updatedTicketTypes);
  };

  // Update a ticket type field
  const updateTicketType = (index: number, field: string, value: any) => {
    const newTicketTypes = [...ticketTypes];
    (newTicketTypes[index] as any)[field] = value;
    setTicketTypes(newTicketTypes);
    
    const currentTicketTypes = form.getValues("ticketTypes");
    const updatedTicketTypes = [...currentTicketTypes];
    (updatedTicketTypes[index] as any)[field] = value;
    form.setValue("ticketTypes", updatedTicketTypes);
  };

  function handleSubmit(data: EventFormValues) {
    onSubmit(data);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-6">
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
                    <Textarea 
                      placeholder="Describe your event" 
                      className="min-h-32" 
                      {...field} 
                    />
                  </FormControl>
                  <FormDescription>
                    Provide details about what attendees can expect.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Event Image URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com/image.jpg" {...field} />
                  </FormControl>
                  <FormDescription>
                    Add a URL to an image representing your event.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Event Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="time"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Start Time</FormLabel>
                    <div className="relative">
                      <FormControl>
                        <Input
                          type="time"
                          {...field}
                          className="pl-10"
                        />
                      </FormControl>
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="categoryId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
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
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a venue" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {venues.map((venue) => (
                          <SelectItem key={venue.id} value={venue.id}>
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

            <FormField
              control={form.control}
              name="isFeatured"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Featured Event</FormLabel>
                    <FormDescription>
                      Featured events appear prominently on the homepage.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium mb-4">Ticket Types</h3>
          <Separator className="mb-6" />

          {ticketTypes.map((ticketType, index) => (
            <Card key={index} className="mb-4">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-base">Ticket Type {index + 1}</CardTitle>
                  {ticketTypes.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeTicketType(index)}
                    >
                      Remove
                    </Button>
                  )}
                </div>
                <CardDescription>Define the ticket details</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <FormLabel>Ticket Type</FormLabel>
                  <Select
                    value={ticketType.type}
                    onValueChange={(value) => 
                      updateTicketType(index, "type", value as TicketTypeEnum)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={TicketTypeEnum.VIP}>VIP</SelectItem>
                      <SelectItem value={TicketTypeEnum.GENERAL_ADMISSION}>General Admission</SelectItem>
                      <SelectItem value={TicketTypeEnum.OTHER}>Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <FormLabel>Name</FormLabel>
                  <Input
                    value={ticketType.name}
                    onChange={(e) => updateTicketType(index, "name", e.target.value)}
                    placeholder="Ticket name"
                  />
                </div>

                <div className="space-y-2">
                  <FormLabel>Description</FormLabel>
                  <Input
                    value={ticketType.description}
                    onChange={(e) => updateTicketType(index, "description", e.target.value)}
                    placeholder="Optional description"
                  />
                </div>

                <div className="space-y-2">
                  <FormLabel>Price ($)</FormLabel>
                  <Input
                    type="number"
                    value={ticketType.price}
                    onChange={(e) => updateTicketType(index, "price", parseFloat(e.target.value))}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                  />
                </div>

                <div className="space-y-2">
                  <FormLabel>Quantity</FormLabel>
                  <Input
                    type="number"
                    value={ticketType.quantity}
                    onChange={(e) => updateTicketType(index, "quantity", parseInt(e.target.value))}
                    placeholder="100"
                    min="1"
                  />
                </div>
              </CardContent>
            </Card>
          ))}

          <Button
            type="button"
            variant="outline"
            onClick={addTicketType}
            className="mt-2"
          >
            Add Ticket Type
          </Button>
        </div>

        <div className="flex justify-end space-x-4">
          <Button variant="outline" type="button">
            Cancel
          </Button>
          <Button type="submit">
            {event ? "Update Event" : "Create Event"}
          </Button>
        </div>
      </form>
    </Form>
  );
}