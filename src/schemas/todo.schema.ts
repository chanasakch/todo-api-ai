import { z } from 'zod';

export const idParamSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: 'Invalid "id".' }),
});

export const createTodoSchema = z.object({
  title: z.string().trim().min(1, 'Invalid "title": must be a non-empty string.'),
});

export const updateTodoSchema = z.object({
  title: z.string().trim().min(1, 'Invalid "title": must be a non-empty string.').optional(),
  completed: z.boolean().optional(),
}).refine(obj => Object.keys(obj).length > 0, {
  message: 'Provide at least one of "title" or "completed".',
});

export const listQuerySchema = z.object({
  completed: z.enum(['true', 'false']).optional(),
  q: z.string().trim().min(1).optional(),
});
