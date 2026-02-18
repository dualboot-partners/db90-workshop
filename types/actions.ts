/**
 * Standard response shape for server actions.
 * Use for consistent success/error handling on the client.
 */
export type ActionResponse<T = void> =
  | { success: true; data: T }
  | { success: false; error: string };
