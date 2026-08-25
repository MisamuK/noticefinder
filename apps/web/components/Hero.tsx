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
      {/* ================================================== */}
      {/* BACKGROUND */}
      {/* ================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-180px] h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-blue-50 blur-3xl sm:h-[500px] sm:w-[900px]" />

        <div className="absolute right-[-180px] top-[400px] h-[300px] w-[300px] rounded-full bg-blue-50/60 blur-3xl sm:h-[350px] sm:w-[350px]" />

        <div className="absolute left-[-180px] top-[650px] h-[280px] w-[280px] rounded-full bg-slate-100/80 blur-3xl sm:h-[300px] sm:w-[300px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-6 sm:pb-24 sm:pt-16 md:pb-32 md:pt-24 lg:px-8">
        {/* ================================================== */}
        {/* HERO CONTENT */}
        {/* ================================================== */}

        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 sm:px-4 sm:text-sm">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
              ✓
            </span>

            Retrouvez vos notices simplement
          </div>

          {/* Title */}
          <h1 className="mt-7 text-[42px] font-bold leading-[1.04] tracking-[-0.045em] text-slate-950 sm:mt-8 sm:text-6xl md:text-7xl lg:text-[76px]">
            La notice de votre meuble.
            <span className="mt-2 block text-blue-600">
              Retrouvée simplement.
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-7 text-slate-500 sm:mt-7 sm:text-lg sm:leading-8">
            Vous avez perdu la notice de votre meuble ?
            Recherchez-la par nom, marque ou référence et
            retrouvez-la en quelques secondes.
          </p>

          {/* ================================================== */}
          {/* SEARCH */}
          {/* ================================================== */}

          <div className="mx-auto mt-8 max-w-3xl sm:mt-10">
            <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_24px_70px_-25px_rgba(37,99,235,0.35)] transition focus-within:border-blue-300 focus-within:shadow-[0_24px_70px_-20px_rgba(37,99,235,0.3)]">
              <div className="flex flex-col gap-2 sm:flex-row">
                {/* Input */}
                <div className="flex min-h-[54px] flex-1 items-center gap-3 px-3 sm:px-4">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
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
                    placeholder="Nom, marque ou référence..."
                    aria-label="Rechercher une notice"
                    className="h-14 w-full min-w-0 bg-transparent text-[15px] text-slate-900 outline-none placeholder:text-slate-400"
                  />
                </div>

                {/* Search button */}
                <button
                  type="button"
                  onClick={handleSearch}
                  className="group flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md active:translate-y-0 sm:w-auto sm:px-7"
                >
                  Rechercher

                  <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                    →
                  </span>
                </button>
              </div>
            </div>

            {/* Photo search */}
            <button
              type="button"
              className="mt-4 inline-flex max-w-full flex-wrap items-center justify-center gap-2 text-center text-sm font-medium text-slate-500 transition hover:text-blue-600 sm:mt-5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm shadow-sm">
                📷
              </span>

              <span>Identifier mon meuble avec une photo</span>

              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-slate-500">
                Bientôt
              </span>
            </button>
          </div>

          {/* ================================================== */}
          {/* TRUST INDICATORS */}
          {/* ================================================== */}

          <div className="mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-slate-400 sm:mt-12 sm:gap-x-7 sm:text-sm">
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

        {/* ================================================== */}
        {/* PRODUCT SHOWCASE */}
        {/* ================================================== */}

        <div className="relative mx-auto mt-16 max-w-6xl sm:mt-20 md:mt-24">
          {/* Glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/70 blur-3xl sm:h-72 sm:w-[80%]" />

          {/* Header */}
          <div className="relative mb-5 flex items-center justify-between px-1 sm:mb-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 sm:text-xs">
              Exemples de notices
            </p>

            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-400 sm:text-xs">
              Prototype
            </span>
          </div>

          {/* Product cards */}
          <div className="relative grid gap-5 md:grid-cols-3">
            {heroProducts.map((product, index) => (
              <a
                key={product.id}
                href={`/products/${product.id}`}
                className={`group block overflow-hidden rounded-[1.5rem] border bg-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${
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
                  <span className="absolute left-4 top-4 rounded-full border border-white/50 bg-white/90 px-3 py-1.5 text-[10px] font-semibold text-slate-700 shadow-sm backdrop-blur sm:text-[11px]">
                    {product.category}
                  </span>

                  {/* PDF */}
                  <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-lg border border-white/50 bg-slate-950/80 px-2.5 py-1.5 text-[9px] font-semibold text-white shadow-lg backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    PDF
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="truncate font-bold tracking-tight text-slate-950">
                        {product.name}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {product.brand}
                      </p>
                    </div>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition duration-200 group-hover:bg-blue-600 group-hover:text-white">
                      →
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="max-w-[55%] truncate font-mono text-[10px] text-slate-400">
                      {product.reference}
                    </span>

                    <span className="text-xs font-semibold text-blue-600">
                      Notice PDF
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}