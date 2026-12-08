import { z } from 'zod'
import { projectTypes } from '../constants/tiers'

export const contactSchema = z.object({
    name: z.string().trim().min(2, 'Please enter your name').max(100, 'Keep it under 100 characters'),
    email: z.string().trim().email('Please enter a valid email'),
    projectType: z.enum(projectTypes),
    budget: z.string().trim().max(100, 'Keep it under 100 characters').optional(),
    message: z.string().trim().min(10, 'Tell me a little more (at least 10 characters)').max(2000, 'Keep it under 2000 characters'),
    website: z.string().optional(), // honeypot: people never see it, so it should stay empty
})
