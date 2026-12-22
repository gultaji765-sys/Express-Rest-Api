const { z } = require("zod");

const bodySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Name must be atleast 2 characters" }),
  age: z.number().int().positive().min(10).max(120),
  location: z.string().min(1).max(40),
});

const patchSchema = bodySchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

const sortSchema = z.object({
  sort: z.enum(["id", "name", "age", "location"]).default("id"),
  order: z.enum(["desc", "asc"]).default("asc"),
});

const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1).catch(1),
  limit: z.coerce.number().int().min(1).max(100).default(10).catch(10),
});

const filterSchema = z.object({
  name: z.string().optional(),
  age: z.coerce.number().int().min(10).max(120).optional(),
  location: z.string().optional(),
});

const pathSchema = z.preprocess(
  (val) => (val === "" || val === null ? undefined : Number(val)),
  z.coerce.number().int().min(1),
);

const userQueries = sortSchema.extend({
  ...filterSchema.shape,
  ...paginationSchema.shape,
});

module.exports = {
  bodySchema,
  patchSchema,
  sortSchema,
  paginationSchema,
  filterSchema,
  pathSchema,
  userQueries,
};
