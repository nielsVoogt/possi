export const ROLES = {
  ADMIN: "ADMIN",
  SERVICE: "SERVICE",
  KITCHEN: "KITCHEN",
} as const;

export type Role = keyof typeof ROLES;
