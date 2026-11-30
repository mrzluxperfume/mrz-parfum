/** Shipping zones charged at checkout. Amounts are euros / cents. */
export const SHIPPING_ZONES = [
  {
    id: "fr",
    label: "Livraison en France",
    amount: 5.99,
    amountCents: 599,
  },
  {
    id: "eu",
    label: "Hors France — Union européenne",
    amount: 14.99,
    amountCents: 1499,
  },
  {
    id: "world",
    label: "Hors Europe",
    amount: 35,
    amountCents: 3500,
  },
];

export function resolveShippingZone(zoneId) {
  const id = String(zoneId || "").trim().toLowerCase();
  return SHIPPING_ZONES.find((zone) => zone.id === id) || null;
}

/** Stripe Checkout shipping_options for a single pre-selected zone. */
export function stripeShippingOptions(zone) {
  return [
    {
      shipping_rate_data: {
        type: "fixed_amount",
        fixed_amount: {
          amount: zone.amountCents,
          currency: "eur",
        },
        display_name: zone.label,
      },
    },
  ];
}
