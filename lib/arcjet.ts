import { env } from "@/env";
import arcjet from "@arcjet/next";

const aj = arcjet({
  key: env.ARCJET_KEY,
  rules: [],
});

export default aj;
