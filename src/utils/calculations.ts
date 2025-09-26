export const TAX_RATE = 0.1; // 10%消費税

export function calculateSubtotal(
  items: Array<{ product: { price: number }; quantity: number }>,
): number {
  return items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
}

export function calculateTax(subtotal: number): number {
  return Math.round(subtotal * TAX_RATE);
}

export function calculateTotal(subtotal: number, tax: number): number {
  return subtotal + tax;
}

export function formatCurrency(amount: number): string {
  return `¥${amount.toLocaleString()}`;
}

export function generateReceiptId(): string {
  return `R${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
