
export const isExpandedDepartment = (hospitalId: string, departmentId: string, expandedDepartment: { hospitalId: string; departmentId: string }[]) => {
  return expandedDepartment.some((item) => item.hospitalId === hospitalId && item.departmentId === departmentId);
};