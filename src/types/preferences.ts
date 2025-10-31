export const VIEW_PREFERENCES = {
  GRID: "GRID",
  TABLE: "TABLE",
} as const;

export type ViewPreference = keyof typeof VIEW_PREFERENCES;
