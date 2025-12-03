import { authFetch } from "@/api/authService";
import { MEMBERSHIP_API_URL } from "@/routes/constant";
import { MemberApprovalStatusResponseSchema, MemberApprovalStatusSchema } from "../schema/member-approval-status";

export const memberApprovalStatus = async (data: MemberApprovalStatusSchema) => {
    try {
      const response = await authFetch<MemberApprovalStatusResponseSchema>(`${MEMBERSHIP_API_URL}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      return response;
    } catch (error) {
      console.error('memberApprovalStatus error', error);
      throw error;
    }
  };