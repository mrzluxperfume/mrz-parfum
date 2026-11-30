/** Mirror of server shipping zones for cart UI (euros). */
export const SHIPPING_ZONES = [
  {
    id: 'fr',
    label: 'Livraison en France',
    amount: 5.99,
  },
  {
    id: 'eu',
    label: 'Hors France — Union européenne',
    amount: 14.99,
  },
  {
    id: 'world',
    label: 'Hors Europe',
    amount: 35,
  },
]

export function shippingAmount(zoneId) {
  return SHIPPING_ZONES.find((z) => z.id === zoneId)?.amount ?? 0
}
