/**
 * Represents an item in the shopping cart (client-side state).
 */
export interface CartItem {
  productId: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
}
