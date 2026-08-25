"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { products } from "../../data/products";

function SearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialQuery = searchParams.get("q") ?? "";

  const [search, setSearch] = useState(initialQuery);

  useEffect(() => {
    setSearch(initialQuery);
  }, [initialQuery]);

  const query = search.trim().toLowerCase();

  /*
   * Filtrage des produits
   */
  const filteredProducts = useMemo(() => {
    if (!query) {
      return products;
    }

    return products.filter((product) => {
      return (
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.reference.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      );
    });
  }, [query]);

  /*
   * Mise à jour de la recherche + URL
   */
  const updateSearch = (value: string) => {
    setSearch(value);

    const trimmedValue = value.trim();

    if (!trimmedValue) {
      router.replace("/search", {
        scroll: false,
      });

      return;
    }

    router.replace(`/search?q=${encodeURIComponent(trimmedValue)}`, {
      scroll: false,
    });
  };

  /*
   * Effacer la recherche
   */
  const clearSearch = () => {
    setSearch("");

    router.replace("/search", {
      scroll: false,
    });
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* ================================================== */}
      {/* HEADER */}
      {/* ================================================== */}

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3"
          >
            <img
              src="/images/logo.png"
              alt="NoticeFinder"
              className="h-10 w-10 object-contain transition duration-200 group-hover:scale-105"
            />

            <span className="text-[19px] font-bold tracking-tight text-slate-950">
              Notice<span className="text-blue-600">Finder</span>
            </span>
          </Link>

          <Link
            href="/"
            className="text-sm font-medium text-slate-500 transition hover:text-blue-600"
          >
            ← Retour à l'accueil
          </Link>
        </div>
      </header>

      {/* ================================================== */}
      {/* SEARCH HERO */}
      {/* ================================================== */}

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-6 md:py-20">
          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
            Recherche
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-[-0.04em] text-slate-950 sm:text-5xl">
            Quelle notice recherchez-vous ?
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
            Recherchez votre meuble par son nom, sa marque ou sa
            référence.
          </p>

          {/* Search input */}
          <div className="mx-auto mt-9 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/50 transition focus-within:border-blue-300 focus-within:shadow-blue-100">
            <div className="flex min-h-[58px] items-center gap-3 px-4">
              {/* Search icon */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5 shrink-0 text-slate-400"
              >
                <circle
                  cx="11"
                  cy="11"
                  r="6.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />

                <path
                  d="m16 16 4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>

              {/* Input */}
              <input
                type="text"
                value={search}
                onChange={(event) =>
                  updateSearch(event.target.value)
                }
                placeholder="Ex. MALM, IKEA, 802.145.68..."
                className="h-14 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 sm:text-base"
                autoFocus
              />

              {/* Clear button */}
              {search && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Effacer la recherche"
                >
                  ×
                </button>
              )}
            </div>
          </div>

          {/* Popular searches */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="mr-1 text-xs text-slate-400">
              Recherches populaires :
            </span>

            {["IKEA", "MALM", "KALLAX", "BESTÅ"].map(
              (suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => updateSearch(suggestion)}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                >
                  {suggestion}
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* ================================================== */}
      {/* RESULTS */}
      {/* ================================================== */}

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8">
        {/* Results header */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              {query ? "Résultats de recherche" : "Catalogue"}
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              {query
                ? `Résultats pour « ${search} »`
                : "Notices disponibles"}
            </h2>
          </div>

          <p className="text-sm text-slate-400">
            {filteredProducts.length}{" "}
            {filteredProducts.length > 1
              ? "notices trouvées"
              : "notice trouvée"}
          </p>
        </div>

        {/* ================================================== */}
        {/* EMPTY STATE */}
        {/* ================================================== */}

        {filteredProducts.length === 0 && (
          <div className="mt-10 rounded-[2rem] border border-slate-200 bg-white px-6 py-20 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
              🔎
            </div>

            <h3 className="mt-6 text-xl font-bold text-slate-950">
              Aucune notice trouvée
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
              Aucun produit ne correspond à votre recherche.
              Essayez avec un autre nom, une marque ou une référence.
            </p>

            <button
              type="button"
              onClick={clearSearch}
              className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Voir toutes les notices
            </button>
          </div>
        )}

        {/* ================================================== */}
        {/* PRODUCT GRID */}
        {/* ================================================== */}

        {filteredProducts.length > 0 && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/30"
              >
                {/* Product image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  {/* Image gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

                  {/* Category badge */}
                  <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-700 shadow-sm backdrop-blur">
                    {product.category}
                  </span>

                  {/* PDF badge */}
                  <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-lg border border-white/50 bg-slate-950/80 px-2.5 py-1.5 text-[10px] font-semibold text-white shadow-lg backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    PDF disponible
                  </span>
                </div>

                {/* Product content */}
                <div className="flex flex-1 flex-col p-6">
                  {/* Brand */}
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-600">
                    {product.brand}
                  </p>

                  {/* Name */}
                  <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-950">
                    {product.name}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
                    {product.description}
                  </p>

                  {/* Bottom section */}
                  <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between border-t border-slate-100 pt-5">
                      {/* Reference */}
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                          Référence
                        </p>

                        <p className="mt-1 font-mono text-[11px] font-medium text-slate-500">
                          {product.reference}
                        </p>
                      </div>

                      {/* Product button */}
                      <Link
                        href={`/products/${product.id}`}
                        className="group/button flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-600 transition duration-200 hover:bg-blue-600 hover:text-white"
                      >
                        Voir la notice

                        <span className="transition-transform duration-200 group-hover/button:translate-x-0.5">
                          →
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

/*
 * Page publique
 *
 * Suspense est nécessaire ici car SearchContent utilise
 * useSearchParams().
 */
export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-50">
          <div className="flex min-h-screen items-center justify-center">
            <p className="text-sm text-slate-500">
              Chargement de la recherche...
            </p>
          </div>
        </main>
      }
    >
      <SearchContent />
    </Suspense>
  );
}