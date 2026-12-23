import { z } from 'zod';

export const projectCategories = [
  { value: 'website', label: 'Website development' },
  { value: 'pwa', label: 'Progressive web application (PWA)' },
  { value: 'software', label: 'Custom business software' },
  { value: 'workflow', label: 'Business automation' },
  { value: 'other', label: 'Not sure yet / something else' },
] as const;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter at least 2 characters.')
    .max(100, 'Please keep your name under 100 characters.'),
  business: z
    .string()
    .trim()
    .max(150, 'Please keep your business name under 150 characters.')
    .optional()
    .default(''),
  email: z.email('Please enter a valid email address.').max(254, 'This email address is too long.'),
  category: z.enum(['website', 'pwa', 'software', 'workflow', 'other'], {
    error: 'Please choose a project category.',
  }),
  description: z
    .string()
    .trim()
    .min(20, 'Tell us a little more (at least 20 characters).')
    .max(4000, 'Please keep your description under 4,000 characters.'),
  budget: z.string().trim().max(100).optional().default(''),
  timeline: z.string().trim().max(100).optional().default(''),
  website: z.string().max(200).optional().default(''),
  startedAt: z.number().int().positive().optional(),
});

export type Enquiry = z.infer<typeof enquirySchema>;

export const conciergeSchema = z.object({
  message: z.string().trim().min(1).max(1000),
  history: z
    .array(z.object({ role: z.enum(['user', 'assistant']), content: z.string().max(1500) }))
    .max(12)
    .default([]),
});
