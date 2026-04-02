import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "laptops";

  const skip = parseInt(searchParams.get("skip") || "0");
  const limit = 6;

  try {
    const response = await fetch(
      `https://dummyjson.com/products/category/${category}`
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Falha ao buscar dados na DummyJSON", products: [] },
        { status: 502 }
      );
    }

    const data = await response.json();

    const paginatedProducts = data.products.slice(skip, skip + limit);

    const totalItems = data.total || data.products.length;

    return NextResponse.json({
      products: paginatedProducts,
      total: totalItems
    });

  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro interno no servidor.";
    return NextResponse.json({ error: message, products: [] }, { status: 500 });
  }
}