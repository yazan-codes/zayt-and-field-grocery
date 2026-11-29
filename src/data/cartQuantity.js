export function getMinimumQuantity(product) {
  return Math.max(1, Math.floor(Number(product.minimumOrderQuantity) || 1));
}

export function getAvailableStock(product) {
  if (product.availabilityStatus === "Out of Stock") return 0;
  if (product.stock == null) return Infinity;
  return Math.max(0, Math.floor(Number(product.stock) || 0));
}

export function isValidCartQuantity(product, quantity) {
  return Number.isSafeInteger(quantity) && quantity >= getMinimumQuantity(product) && quantity <= getAvailableStock(product);
}
