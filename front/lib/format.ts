const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const shortCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  trailingZeroDisplay: "stripIfInteger",
});

const date = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export const formatCurrency = (amount: number) => currency.format(amount);

export const formatShortCurrency = (amount: number) =>
  shortCurrency.format(amount);

export const formatSignedCurrency = (amount: number) =>
  `${amount > 0 ? "+" : "-"}${currency.format(Math.abs(amount))}`;

export const formatDate = (value: string) => date.format(new Date(value));
