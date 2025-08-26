const { z } = require('zod');

const UserSchema = z.object({
  id: z.number().optional(),
  username: z.string().min(3).max(50),
  email: z.string().email(),
  password: z.string().min(6),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional()
});

const CreateUserSchema = UserSchema.omit({ id: true, createdAt: true, updatedAt: true });
const UpdateUserSchema = UserSchema.partial().omit({ id: true, createdAt: true, updatedAt: true });

module.exports = {
  UserSchema,
  CreateUserSchema,
  UpdateUserSchema
};