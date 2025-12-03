import { z } from 'zod';

const memberSchema = z.object({
  mberId: z.string(),
  mberNm: z.string(),
  roleNm: z.string()
});
export type MemberSchema = z.infer<typeof memberSchema>;
const departmentSchema = z.object({
  departmentId: z.string(),
  departmentName: z.string(),
  members: z.array(memberSchema)
});
export type DepartmentSchema = z.infer<typeof departmentSchema>;
export const chatMemberInvitationSchema = z.object({
  hospitalId: z.string(),
  hospitalName: z.string(),
  departments: z.array(departmentSchema)
});
export type ChatMemberInvitationSchema = z.infer<
  typeof chatMemberInvitationSchema
>;
export const chatMemberInvitationResponseSchema = z.array(
  chatMemberInvitationSchema
);
export type ChatMemberInvitationResponseSchema = z.infer<
  typeof chatMemberInvitationResponseSchema
>;

export const chatMemberInvitationFlattenedSchema = z.object({
  hospitalName: z.string(),
  hospitalId: z.string(),
  departmentName: z.string(),
  departmentId: z.string(),
  members: z.array(memberSchema)
});

export type ChatMemberInvitationFlattenedSchema = z.infer<
  typeof chatMemberInvitationFlattenedSchema
>;

export const transformToFlattenedStructure = (
  data: ChatMemberInvitationResponseSchema
): ChatMemberInvitationFlattenedSchema[] => {
  return data.flatMap((hospital) =>
    hospital.departments.map((department) => ({
      hospitalName: hospital.hospitalName,
      hospitalId: hospital.hospitalId,
      departmentName: department.departmentName,
      departmentId: department.departmentId,
      members: department.members
    }))
  );
};

export const requestChatInviteMembersSchema = z.object({
  roomId: z.string(),
  mberIdList: z.array(z.string())
});
export type RequestChatInviteMembersSchema = z.infer<
  typeof requestChatInviteMembersSchema
>;

export const memberInvitationSelectedSchema = z.object({
  ...memberSchema.shape,
  departmentNm: z.string()
});
export type MemberInvitationSelectedSchema = z.infer<
  typeof memberInvitationSelectedSchema
>;