import z from "zod";
import "dotenv/config";

const env = z.object({
  HOST: z.string().default("0.0.0.0"),
  PORT: z.coerce.number().default(3333),
  JWT_SECRET: z.uuid("JWT Secret invalid!"),
});

export default env.parse(env);
