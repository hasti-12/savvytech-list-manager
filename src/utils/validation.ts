import { z } from 'zod';

export const itemSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be less than 100 characters'),
  subtitle: z
    .string()
    .min(1, 'Description is required')
    .min(5, 'Description must be at least 5 characters')
    .max(500, 'Description must be less than 500 characters'),
});

export type ItemFormData = z.infer<typeof itemSchema>;

