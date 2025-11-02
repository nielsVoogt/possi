export const LOCALSTORAGE_KEYS = {
  TABLES: "tables-view",
  PRODUCTS: "products-view",
  EMPLOYEES: "employees-view",
} as const;

export type LocalStorageKey = keyof typeof LOCALSTORAGE_KEYS;
