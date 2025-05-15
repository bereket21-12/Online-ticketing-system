import * as z from "zod";

export const eventFormSchema = z.object({
  title: z.string().min(2, { message: "Title must be at least 2 characters." }),
  description: z
    .string()
    .min(10, { message: "Description must be at least 10 characters." }),
  imageFile: z
    .instanceof(File)
    .refine((file) => file.size <= 5 * 1024 * 1024, `Max file size is 5MB.`)
    .refine(
      (file) => ["image/jpeg", "image/png", "image/gif"].includes(file.type),
      "Only .jpg, .png, and .gif formats are supported."
    ),
  eventDateTime: z.date(),

  location: z
    .string()
    .min(2, { message: "Location must be at least 2 characters." }),
  categoryId: z.string({ required_error: "Please select a category." }),
  venueId: z.string({ required_error: "Please select a venue." }),
  isFeatured: z.boolean().default(false),
});

export type EventFormValues = z.infer<typeof eventFormSchema>;
