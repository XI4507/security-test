import { deleteProduct, getProduct } from "@/lib/products";
import { NextResponse } from "next/server";

type RouteContext = { params: Promise<{ id: string }> };

// NOT PROTECTED — no login required. Anyone can read or delete any product.

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const product = getProduct(id);

  if (!product) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(product);
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const removed = deleteProduct(id);

  if (!removed) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ message: `Product ${id} deleted` });
}