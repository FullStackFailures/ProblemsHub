import { z } from 'zod';

export const problemSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name too long').trim(),
  contactType: z.enum(['email', 'phone', 'instagram']),
  contact: z.string().trim(),
  category: z.string().min(1, 'Please select a category'),
  title: z
    .string()
    .min(10, 'Title must be at least 10 characters')
    .max(100, 'Title must be under 100 characters')
    .trim(),
  description: z.string().min(20, 'Please describe the problem in more detail').trim(),
  solutionIdea: z.string().max(500, 'Solution idea must be under 500 characters').optional(),
  honeypot: z.string().max(0).optional(),
  fingerprint: z.string().optional(),
}).refine(
  (data) => {
    if (data.contactType === 'email') {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contact);
    }
    if (data.contactType === 'phone') {
      return /^\+?[1-9]\d{6,14}$/.test(data.contact.replace(/[\s\-()]/g, ''));
    }
    if (data.contactType === 'instagram') {
      return /^@?[a-zA-Z0-9._]{1,30}$/.test(data.contact);
    }
    return false;
  },
  { message: 'Invalid contact format', path: ['contact'] }
);

export const commentSchema = z.object({
  name: z.string().min(1, 'Name is required').max(50, 'Name too long').trim(),
  content: z
    .string()
    .min(1, 'Comment cannot be empty')
    .max(500, 'Comment too long')
    .trim(),
  fingerprint: z.string().optional(),
  parentCommentId: z.string().nullable().optional(),
  replyToName: z.string().nullable().optional(),
});

export const voteSchema = z.object({
  fingerprint: z.string().min(1, 'Fingerprint required'),
});

export const statusUpdateSchema = z.object({
  token: z.string().min(1, 'Token required'),
  status: z.enum(['building', 'solved', 'closed']),
});

export type ProblemInput = z.infer<typeof problemSchema>;
export type CommentInput = z.infer<typeof commentSchema>;
