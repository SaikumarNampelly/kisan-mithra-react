export const ROLE_ROUTES = {
  FARMER: "/farmer",
  CUSTOMER: "/customer",
  AGRI_EXPERT: "/doctor",
  ADMIN: "/admin",
};

export function normalizeRole(role) {
  if (typeof role !== "string") return "";
  return role.trim().toUpperCase();
}

export function getUserRole(user) {
  const prefRole = normalizeRole(user?.prefs?.role);
  if (prefRole) return prefRole;

  if (Array.isArray(user?.labels)) {
    const matchedLabel = user.labels.find((label) => {
      const normalized = normalizeRole(label);
      return Boolean(normalized && ROLE_ROUTES[normalized]);
    });
    if (matchedLabel) return normalizeRole(matchedLabel);
  }

  return "";
}

export function getDashboardPathForRole(role) {
  return ROLE_ROUTES[normalizeRole(role)] || "/";
}
