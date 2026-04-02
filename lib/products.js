/**
 * DummyJSON — produtos da categoria laptops.
 * @see https://dummyjson.com/docs/products
 */

const LAPTOPS_URL = "https://dummyjson.com/products/category/laptops?limit=200";

/**
 * Normaliza um item da API para o payload público (id, title, price, thumbnail).
 * @param {object} raw
 */
function mapProduct(raw) {
  return {
    id: raw.id,
    title: raw.title,
    price: raw.price,
    thumbnail: raw.thumbnail,
  };
}

/**
 * Busca produtos laptops na DummyJSON e devolve lista formatada.
 * @returns {Promise<{ ok: true, products: object[], error: null } | { ok: false, products: [], error: string }>}
 */
export async function fetchLaptopProductsFromDummyJson() {
  try {
    const response = await fetch(LAPTOPS_URL, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error(`Falha HTTP ${response.status} ao buscar produtos.`);
    }

    const data = await response.json();
    const list = Array.isArray(data.products) ? data.products : [];

    const products = list.map(mapProduct);

    return { ok: true, products, error: null };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erro desconhecido ao obter produtos.";
    return { ok: false, products: [], error: message };
  }
}
