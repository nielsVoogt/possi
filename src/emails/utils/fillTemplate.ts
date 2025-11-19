export function fillTemplate<T extends Record<string, unknown>>(
  template: string,
  variables: T
): string {
  return template.replace(/{{(.*?)}}/g, (_, key: string) => {
    const trimmed = key.trim();

    return Object.prototype.hasOwnProperty.call(variables, trimmed)
      ? String(variables[trimmed])
      : "";
  });
}
