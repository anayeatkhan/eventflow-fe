// never import this in client components
import { z } from "zod";

const schema = z.object({
  API_SECRET_KEY: z.string().min(1),
  API_URL: z.string().url(),
});

export const serverEnv = schema.parse(process.env);
