// Map images saved in carts and orders before the catalog switched to WebP.
const legacyProductImages = new Map([
  ["/images/broccoli-isolated.jpg", "/images/zayt-field/products/08.webp"],
  ["/images/carrots-closeup.jpg", "/images/zayt-field/products/09.webp"],
  ["/images/green-chili-wood.jpg", "/images/zayt-field/products/20.webp"],
  ["/images/salad-bowl-overhead.jpg", "/images/zayt-field/products/22.webp"],
]);

export function resolveProductImage(image) {
  return legacyProductImages.get(image) ?? image;
}

export function restoreCartItemImages(item) {
  const restored = { ...item, thumbnail: resolveProductImage(item.thumbnail) };
  if (Array.isArray(item.images)) {
    restored.images = item.images.map(resolveProductImage);
  }
  return restored;
}
