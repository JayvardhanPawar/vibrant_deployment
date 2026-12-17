// One place that decides which products are "New Arrivals" and "Best Offers".
// Ticked products (from the admin dashboard) are used first. If none are
// ticked, the list is worked out automatically.

const isOn = (v) => v === true || v === 1 || v === "1" || v === "true";

export const discount = (p) => {
  const price = Number(p.price);
  const old = Number(p.mrp || p.originalPrice || p.oldPrice);
  return price > 0 && old > price ? (old - price) / old : 0;
};

const added = (p) => Date.parse(p.createdAt || p.created_at) || 0;

export function getNewArrivals(products) {
  const ticked = products.filter((p) => isOn(p.is_new_arrival ?? p.isNewArrival));
  const list = ticked.length ? ticked : products.filter(added);
  const sorted = [...list].sort((a, b) => added(b) - added(a));
  return ticked.length ? sorted : sorted.slice(0, 8);
}

export function getBestOffers(products) {
  const ticked = products.filter((p) => isOn(p.is_best_offer ?? p.isBestOffer));
  const list = ticked.length ? ticked : products.filter(discount);
  return [...list].sort((a, b) => discount(b) - discount(a));
}
