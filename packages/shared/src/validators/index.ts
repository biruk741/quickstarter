import { z } from "zod";

export const emailSchema = z.string().email("Invalid email address");

export const passwordSchema = z
	.string()
	.min(8, "Password must be at least 8 characters");

export const signUpSchema = z.object({
	name: z.string().min(1, "Name is required").max(255),
	email: emailSchema,
	password: passwordSchema,
});

export const signInSchema = z.object({
	email: emailSchema,
	password: z.string().min(1, "Password is required"),
});

export const updateUserSchema = z.object({
	name: z.string().min(1).max(255).optional(),
	image: z.string().url().optional().nullable(),
});

export const paginationSchema = z.object({
	page: z.coerce.number().int().min(1).default(1),
	pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;
