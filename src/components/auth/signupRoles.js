export const SIGNUP_ROLE_LIST = [
  {
    key: "FARMER",
    label: "Farmer",
    badge: "Farmer Role",
    loginBadge: "Farmer Login",
    dotClass: "bg-emerald-400",
    iconBgClass: "bg-emerald-100 text-emerald-700",
    headline: "Farmer Account",
    loginHeadline: "Farmer Workspace",
    shortSummary: "Sell crops, buy seeds & consult experts",
    needs: [
      "Name, Email & Password (8+ chars)",
      "Location, Land Size & Crops",
      "Optional Profile Image",
    ],
    actions: [
      "Buy seeds & crop pesticides",
      "Sell fresh vegetables directly",
      "Consult Agri-Experts via chat & video",
      "Manage cart, orders & listings",
    ],
  },
  {
    key: "CUSTOMER",
    label: "Customer",
    badge: "Customer Role",
    loginBadge: "Customer Login",
    dotClass: "bg-sky-400",
    iconBgClass: "bg-sky-100 text-sky-700",
    headline: "Customer Account",
    loginHeadline: "Customer Marketplace",
    shortSummary: "Buy fresh vegetables direct from farms",
    needs: [
      "Name, Email & Password (8+ chars)",
      "Delivery Address & Phone Number",
      "Optional Profile Image",
    ],
    actions: [
      "Browse farm-fresh vegetables",
      "Add items to cart & order",
      "Pay online & track orders",
    ],
  },
  {
    key: "AGRI_EXPERT",
    label: "Agri-Expert",
    badge: "Agri-Expert Role",
    loginBadge: "Agri-Expert Login",
    dotClass: "bg-amber-400",
    iconBgClass: "bg-amber-100 text-amber-700",
    headline: "Agri-Expert Account",
    loginHeadline: "Agri-Expert Desk",
    shortSummary: "Guide farmers and host online sessions",
    needs: [
      "Name, Email & Password (8+ chars)",
      "Qualification, Experience & Specialty",
      "Optional Profile Image",
    ],
    actions: [
      "Review consultation requests",
      "Host chat & video sessions",
      "Track schedules & payments",
    ],
  },
];

export const ADMIN_ROLE_INFO = {
  key: "ADMIN",
  label: "Admin",
  badge: "Admin Role",
  loginBadge: "Admin Portal",
  dotClass: "bg-emerald-400",
  iconBgClass: "bg-emerald-100 text-emerald-700",
  headline: "Admin Control Desk",
  loginHeadline: "Platform Control Desk",
  shortSummary: "Manage platform users, inventory & orders",
  needs: [
    "Authorized Admin email & password",
  ],
  actions: [
    "Monitor platform users, orders & revenue",
    "Verify & manage Farmer, Customer & Expert accounts",
    "Approve, add & audit seed and pesticide stock",
    "Review system analytics and admin reports",
  ],
};

export const SIGNUP_ROLES_BY_KEY = Object.fromEntries(
  SIGNUP_ROLE_LIST.map((role) => [role.key, role])
);

export function getRoleFlipDirection(prevRole, nextRole) {
  const prevIdx = SIGNUP_ROLE_LIST.findIndex((r) => r.key === prevRole);
  const nextIdx = SIGNUP_ROLE_LIST.findIndex((r) => r.key === nextRole);
  return nextIdx >= prevIdx ? 1 : -1;
}
