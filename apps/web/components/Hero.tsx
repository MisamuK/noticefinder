"use client";

import { useState } from "react";
import { products } from "../data/products";

export default function Hero() {
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    const query = search.trim();

    if (!query) {
      window.location.href = "/search";
      return;
    }

    window.location.href = `/search?q=${encodeURIComponent(query)}`;
  };

  const heroProducts = products.slice(0, 3);

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-180px] h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-blue-50 blur-3xl" />

        <div className="absolute right-[-150px] top-[350px] h-[350px] w-[350px] rounded-full bg-blue-50/60 blur-3xl" />

        <div className="absolute left-[-150px] top-[600px] h-[300px] w-[300px] rounded-full bg-slate-100/80 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-16 sm:px-6 md:pb-32 md:pt-24 lg:px-8">

        {/* Hero heading */}
        <div className="mx-auto max-w-4xl text-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700 sm:text-sm">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
              ✓
            </span>

            Retrouvez vos notices simplement
          </div>

          {/* Title */}
          <h1 className="mt-8 text-[46px] font-bold leading-[1.02] tracking-[-0.045em] text-slate-950 sm:text-6xl md:text-7xl lg:text-[76px]">
            La notice de votre meuble.
            <span className="mt-2 block text-blue-600">
              Retrouvée simplement.
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg sm:leading-8">
            Vous avez perdu la notice de votre meuble ?
            Recherchez-la par nom, marque ou référence et
            retrouvez-la en quelques secondes.
          </p>

          {/* Search */}
          <div className="mx-auto mt-10 max-w-3xl">
            <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_24px_70px_-25px_rgba(37,99,235,0.35)] transition focus-within:border-blue-300 focus-within:shadow-[0_24px_70px_-20px_rgba(37,99,235,0.3)]">

              <div className="flex flex-col gap-2 sm:flex-row">

                {/* Input */}
                <div className="flex min-h-[56px] flex-1 items-center gap-3 px-4">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5 shrink-0 text-slate-400"
                  >
                    <circle
                      cx="11"
                      cy="11"
                      r="7"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />

                    <path
                      d="m20 20-4-4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>

                  <input
                    type="text"
                    value={search}
                    onChange={(event) =>
                      setSearch(event.target.value)
                    }
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        handleSearch();
                      }
                    }}
                    placeholder="Nom du meuble, marque ou référence..."
                    className="h-14 w-full bg-transparent text-[15px] text-slate-900 outline-none placeholder:text-slate-400"
                  />
                </div>

                {/* Button */}
                <button
                  type="button"
                  onClick={handleSearch}
                  className="group flex min-h-[56px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md active:translate-y-0"
                >
                  Rechercher

                  <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                    →
                  </span>
                </button>
              </div>
            </div>

            {/* Secondary action */}
            <button
              type="button"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm shadow-sm">
                📷
              </span>

              Identifier mon meuble avec une photo

              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                Bientôt
              </span>
            </button>
          </div>

          {/* Trust indicators */}
          <div className="mx-auto mt-12 flex max-w-2xl flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs text-slate-400 sm:text-sm">
            <div className="flex items-center gap-2">
              <span className="text-blue-600">✓</span>
              Recherche par référence
            </div>

            <span className="hidden h-3 w-px bg-slate-200 sm:block" />

            <div className="flex items-center gap-2">
              <span className="text-blue-600">✓</span>
              Notices PDF
            </div>

            <span className="hidden h-3 w-px bg-slate-200 sm:block" />

            <div className="flex items-center gap-2">
              <span className="text-blue-600">✓</span>
              Sans inscription
            </div>
          </div>
        </div>

        {/* Product showcase */}
        <div className="relative mx-auto mt-20 max-w-6xl sm:mt-24">

          {/* Glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/70 blur-3xl" />

          {/* Label */}
          <div className="relative mb-6 flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
              Exemples de notices
            </p>

            <span className="text-xs text-slate-400">
              Prototype
            </span>
          </div>

          {/* Cards */}
          <div className="relative grid gap-5 md:grid-cols-3">

            {heroProducts.map((product, index) => (
              <article
                key={product.id}
                className={`group overflow-hidden rounded-[1.5rem] border bg-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  index === 1
                    ? "border-blue-100 shadow-blue-100/40 md:-translate-y-5"
                    : "border-slate-200/80 shadow-slate-200/50"
                }`}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

                  {/* Category */}
                  <span className="absolute left-4 top-4 rounded-full border border-white/50 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-slate-700 shadow-sm backdrop-blur">
                    {product.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-bold tracking-tight text-slate-950">
                        {product.name}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {product.brand}
                      </p>
                    </div>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                      →
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="font-mono text-[10px] text-slate-400">
                      {product.reference}
                    </span>

                    <span className="text-xs font-semibold text-blue-600">
                      Notice PDF
                    </span>
                  </div>
                </div>
              </article>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}