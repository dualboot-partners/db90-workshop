/**
 * Represents an item in the shopping cart (client-side state).
 */
export interface CartItem {
  productId: string;
  name: string;
  originalPrice: number;
  productDiscountPercent: number | null;
  imageUrl: string;
  quantity: number;
}

/**
 * Minimal cart line input for server-side pricing validation.
 */
export interface CartLineInput {
  productId: string;
  quantity: number;
}
