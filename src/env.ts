import { z } from 'zod';


// Define the schema for environment variables
const envSchema = z.object({
  DATABASE_URL: z.string().startsWith('postgres://'),
  PORT: z.coerce.number().default(3000),
  JWT_SECRET: z.string().min(32),
});


// Parse and validate the environment variables
export const env = envSchema.parse(process.env);