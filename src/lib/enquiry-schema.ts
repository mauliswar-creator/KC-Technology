import { z } from "zod";

export const enquirySubjects = ["IT Courses", "Mechanical Engineering", "PhD Research", "IT Services", "Admission", "General Enquiry"] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Please enter a valid email").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{7,16}$/, "Please enter a valid phone number"),
  subject: z.enum(enquirySubjects, { message: "Please choose a subject" }),
  course: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(2000),
  /** Honeypot – must stay empty. */
  website: z.string().max(0).optional().or(z.literal("")),
  /** Timestamp when the form was rendered (spam timing check). */
  startedAt: z.number().int().positive(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
