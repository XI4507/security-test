/**
 * Interview snippet: deleting a product with no auth checks.
 * Compare with what you would add before calling deleteProduct().
 */

import { deleteProduct } from "../src/lib/products";

// --- BAD (current demo API behavior) ---
export async function deleteProductHandlerBad(
  productId: string,
): Promise<Response> {
  const removed = deleteProduct(productId);
  if (!removed) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }
  return Response.json({ ok: true });
}

// --- BETTER (sketch — not wired in this project) ---
export async function deleteProductHandlerBetter(
  productId: string,
  // user: { id: string; isAdmin: boolean } | null,
): Promise<Response> {
  // if (!user) {
  //   return Response.json({ error: "Unauthorized" }, { status: 401 });
  // }
  // if (!user.isAdmin) {
  //   return Response.json({ error: "Forbidden" }, { status: 403 });
  // }

  const removed = deleteProduct(productId);
  if (!removed) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }
  return Response.json({ ok: true });
}