import { z } from "zod";

export const sessionInput = z.object({
  email: z.string().trim().min(1),
  password: z.string().min(1),
});
