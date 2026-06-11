import { z } from 'zod';


// Define the schema for environment variables
const envSchema = z.object({
  DATABASE_URL: z.string().startsWith('postgres://'),
  PORT: z.coerce.number().default(3000),
  JWT_SECRET: z.string().min(32),
  APP_STAGE: z.enum(['dev', 'test', 'prod']).default('dev')
});


// Parse and validate the environment variables
export const env = envSchema.parse(process.env);