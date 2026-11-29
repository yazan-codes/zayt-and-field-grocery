export function getCartUnitPrice(item) {
  const discount = item.discountPercentage || 0;
  return Math.round(item.price * (1 - discount / 100) * 100) / 100;
}

export function calculateCartSubtotal(items) {
  const cents = items.reduce((sum, item) => {
    return sum + Math.round(getCartUnitPrice(item) * 100) * item.quantity;
  }, 0);
  return cents / 100;
}

export function calculateOrderTotals(order) {
  const subtotalCents = order.items.reduce((sum, item) => {
    return sum + Math.round(item.price * 100) * item.quantity;
  }, 0);
  return {
    subtotal: subtotalCents / 100,
    shipping: order.shipping,
    discount: order.discount,
    total: (subtotalCents + Math.round(order.shipping * 100) - Math.round(order.discount * 100)) / 100,
  };
}
