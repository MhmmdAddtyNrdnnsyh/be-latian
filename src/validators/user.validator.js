import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(1, "Name Is Required"),
  username: z.string().min(1, "Username Is Required"),
  email: z.string().email("Invalid Email Format"),
});
