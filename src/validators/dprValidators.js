const { z } = require("zod");

const createDprSchema = z.object({
  date: z.string().date(),
  work_description: z.string().trim().min(5),
  weather: z.string().trim().min(2),
  worker_count: z.coerce.number().int().nonnegative()
});

const dprQuerySchema = z.object({
  date: z.string().date().optional()
});

module.exports = { createDprSchema, dprQuerySchema };
