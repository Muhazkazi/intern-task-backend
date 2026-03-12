const { z } = require("zod");

const dateString = z.string().date();

const createProjectSchema = z.object({
  name: z.string().trim().min(2),
  description: z.string().trim().min(5),
  startDate: dateString,
  endDate: dateString,
  status: z.enum(["planned", "active", "completed"]).optional(),
  budget: z.coerce.number().nonnegative().optional(),
  location: z.string().trim().min(2).optional()
});

const updateProjectSchema = createProjectSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: "At least one field is required for update." }
);

const projectQuerySchema = z.object({
  status: z.enum(["planned", "active", "completed"]).optional(),
  limit: z.coerce.number().int().positive().max(100).default(10),
  offset: z.coerce.number().int().min(0).default(0)
});

module.exports = {
  createProjectSchema,
  updateProjectSchema,
  projectQuerySchema
};
