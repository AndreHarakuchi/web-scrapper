import Image from "next/image";

export default function ProductGrid({ products }) {
  if (!products.length) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/80 p-12 text-center dark:border-zinc-600 dark:bg-zinc-900/40">
        <p className="text-lg font-medium text-zinc-700 dark:text-zinc-200">
          Nenhum produto encontrado.
        </p>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((p) => (
        <li
          key={p.id}
          className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm transition hover:border-violet-300/80 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900/60 dark:hover:border-violet-500/40"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
            <Image
              src={p.thumbnail}
              alt={p.title}
              fill
              className="object-contain p-4 transition duration-300 group-hover:scale-[1.03]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          </div>
          <div className="flex flex-1 flex-col gap-2 p-5">
            <h2 className="line-clamp-2 min-h-[3rem] text-base font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
              {p.title}
            </h2>
            <p className="mt-auto text-xl font-bold tabular-nums text-violet-600 dark:text-violet-400">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "USD",
              }).format(p.price)}
            </p>
            <span className="text-xs text-zinc-400 dark:text-zinc-500">ID #{p.id}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
