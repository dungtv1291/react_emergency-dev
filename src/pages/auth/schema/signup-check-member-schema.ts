import { z } from 'zod';

export const signupMemberCheckIdSchema = z.boolean();

export type SignupMemberCheckIdResponseSchema = z.infer<
  typeof signupMemberCheckIdSchema
>;
