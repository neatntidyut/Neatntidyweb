import { z } from "zod";

export const bookingSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  serviceType: z.string().min(1, "Please select a service type"),
  instructions: z.string().optional(),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
