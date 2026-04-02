"use client";

import { useState, useEffect } from "react";
import ProductGrid from "@/components/ProductGrid";

export default function Home() {
  const [category, setCategory] = useState("laptops");
  const [products, setProducts] = useState([]);

  const [total, setTotal] = useState(0);
  const [currentSkip, setCurrentSkip] = useState(0);

  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const tabs = ["laptops", "smartphones", "fragrances"];
  const limit = 4;

  useEffect(() => {
    setLoading(true);
    setError(null);
    setCurrentSkip(0);

    fetch(`/api/scrape?category=${category}&skip=0`)
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao conectar com o servidor.");
        return res.json();
      })
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setProducts(data.products);
        setTotal(data.total);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [category]);


  const handleRefresh = () => {
    setIsRefreshing(true);


    let nextSkip = currentSkip + limit;
    if (nextSkip >= total) {
      nextSkip = 0;
    }

    fetch(`/api/scrape?category=${category}&skip=${nextSkip}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);

        setProducts(data.products);
        setCurrentSkip(nextSkip);
        setIsRefreshing(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsRefreshing(false);
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 via-white to-violet-50/30 dark:from-zinc-950 dark:via-zinc-900 dark:to-violet-950/20">
      <header className="border-b border-zinc-200/80 bg-white/70 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-violet-600 dark:text-violet-400">
              Catálogo Web
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              Produtos
            </h1>

            <nav className="mt-6 flex flex-wrap gap-3">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setCategory(tab)}
                  className={`rounded-lg px-5 py-2.5 text-sm font-semibold capitalize transition-all duration-300 ${category === tab
                    ? "bg-violet-600 text-white shadow-[0_0_15px_rgba(124,58,237,0.5)] dark:bg-violet-500"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800/50 dark:text-zinc-400 dark:hover:bg-zinc-800"
                    }`}
                >
                  {tab === "fragrances" ? "Perfumes" : tab}
                </button>
              ))}
            </nav>
          </div>

          {!loading && !error && (
            <div className="flex items-center gap-4">
              {/* --- BOTÃO DE REFRESH --- */}
              {products.length > 0 && (
                <button
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  className="flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-violet-100 hover:text-violet-700 disabled:opacity-50 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-violet-900/50 dark:hover:text-violet-300"
                >
                  <svg
                    className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                  </svg>
                  {isRefreshing ? "Atualizando..." : "Atualizar"}
                </button>
              )}
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12">
        {loading ? (
          <div className="flex min-h-[40vh] items-center justify-center">
            <p className="animate-pulse text-lg font-medium text-violet-600 dark:text-violet-400">
              Carregando {category === "fragrances" ? "perfumes" : category}...
            </p>
          </div>
        ) : error ? (
          <div className="mx-auto max-w-lg rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900/50 dark:bg-zinc-900">
            <h2 className="text-xl font-semibold text-red-800 dark:text-red-300">Oops! Algo deu errado.</h2>
            <p className="mt-2 text-sm text-red-700/90 dark:text-red-200/80">{error}</p>
          </div>
        ) : (
          <div className={`transition-opacity duration-300 ${isRefreshing ? "opacity-40" : "opacity-100"}`}>
            <ProductGrid products={products} />
          </div>
        )}
      </main>
    </div>
  );
}