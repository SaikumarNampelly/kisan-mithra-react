export const ROLE_ROUTES = {
  FARMER: "/farmer",
  CUSTOMER: "/customer",
  AGRI_EXPERT: "/doctor",
  ADMIN: "/admin",
};

export function getDashboardPathForRole(role) {
  return ROLE_ROUTES[role] || "/";
}
