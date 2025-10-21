// @TODO Amount should be in cents to avoid floating point issues

export const formatPrice = (
  amount: number,
  currency: string = "EUR"
): string => {
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency,
  }).format(amount);
};
