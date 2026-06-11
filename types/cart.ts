/**
 * Represents an item in the shopping cart (client-side state).
 */
export interface CartItem {
  productId: string;
  name: string;
  imageUrl: string;
  quantity: number;
  /** List price before any discount. */
  originalUnitPrice: number;
  /** Product-level discount percentage at the time the item was added. */
  productDiscountPercentage: number | null;
}
