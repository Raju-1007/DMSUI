export const getPendingStatusForRole = (role) => {
  if (role === "MANDAL_ADMIN") return "SUBMITTED";
  if (role === "DISTRICT_ADMIN") return "APPROVED_BY_MANDAL";
  if (role === "STATE_ADMIN") return "APPROVED_BY_DISTRICT";
  return null;
};
