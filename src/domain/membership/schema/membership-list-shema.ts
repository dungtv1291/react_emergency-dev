import { z } from 'zod';


// Schema cho subDeptIds array (theo cấu trúc data mẫu)
export const membershipListsubDeptIdsSchema = z.object({
  departmentID: z.string(),
  departmentNm: z.string()
});

export const membershipListDataSchema = z.object({
  memberID: z.string(),
  memberName: z.string(),
  mobile: z.string(),
  memberEmail: z.string().nullable(),
  hospitalId: z.string(),
  hospitalNm: z.string(),
  mainDeptId: z.string(),
  mainDeptNm: z.string(),
  subDeptIds: z.array(membershipListsubDeptIdsSchema).nullable(),
  prmdId: z.string().nullable(),
  prmdNm: z.string().nullable(),
  authorCodeNm: z.string().nullable(),
  authorCode: z.string(),
  memberStatus: z.string().nullable(),
  memberStatusNm: z.string().nullable(),
  approveDt: z.string().nullable()
})

export type MembershipListDataSchema = z.infer<typeof membershipListDataSchema>;

// Response schema cho API (theo cấu trúc data mẫu là array các member)
export const responseMembershipListSchema = z.array(membershipListDataSchema);
export type ResponseMembershipListSchema = z.infer<typeof responseMembershipListSchema>;

// Sửa lại schema cho phù hợp với data trả về từ API (dựa trên ảnh):
// Dữ liệu trả về là một object có các trường: data (array), page, size, total, totalPages
export const membershipListSchema = z.object({
  data: z.array(membershipListDataSchema),
  page: z.number(),
  size: z.number(),
  total: z.number(),
  totalPages: z.number()
});

export type MembershipListSchema = z.infer<typeof membershipListSchema>;



// Schema cho request parameters (không thay đổi vì không có trong cấu trúc data mẫu)
export const membershipListRequestSchema = z.object({
  pageNo: z.number().default(0),
  recordCountPerPage: z.number().default(0),
  searchCondition: z.string().optional(),
  searchKeyword: z.string().optional()
});

export type MembershipListRequestSchema = z.infer<typeof membershipListRequestSchema>; 