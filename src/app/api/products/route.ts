import { addProduct, listProducts } from "@/lib/products";
import { NextResponse } from "next/server";

// NOT PROTECTED — no login required. Anyone can read or add products.

export async function GET() {
  return NextResponse.json(listProducts());
}

export async function POST(request: Request) {
  let body: { name?: string; price?: number };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = body.name?.trim();
  const price = body.price;

  if (!name || price === undefined || Number.isNaN(Number(price))) {
    return NextResponse.json(
      { error: "name and price are required" },
      { status: 400 },
    );
  }

  const product = addProduct(name, Number(price));
  return NextResponse.json(product, { status: 201 });
}