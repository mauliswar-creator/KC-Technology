import { z } from "zod";

export const enquirySubjects = [
  "IT Courses",
  "Training & Development",
  "Final Year Projects",
  "Internship",
  "General Enquiry",
] as const;

export const enquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .regex(/^[+\d\s\-()]{7,20}$/, "Please enter a valid phone number"),
  subject: z.enum(enquirySubjects),
  course: z.string().max(100).optional(),
  message: z.string().min(10, "Please provide a brief message (at least 10 characters)").max(1000),
  // honeypot
  website: z.string().max(0, "Bot detected").optional(),
  // time check
  startedAt: z.number().optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
