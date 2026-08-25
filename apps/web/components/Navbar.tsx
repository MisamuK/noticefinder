"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <img
            src="/images/logo.png"
            alt="NoticeFinder"
            className="h-10 w-10 object-contain transition duration-200 group-hover:scale-105"
          />

          <span className="text-[19px] font-bold tracking-[-0.02em] text-slate-950">
            Notice<span className="text-blue-600">Finder</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Accueil
          </Link>

          <Link
            href="/search"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Trouver une notice
          </Link>

          <a
            href="/#how-it-works"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Comment ça marche ?
          </a>
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <Link
            href="/search"
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md"
          >
            Trouver une notice
          </Link>
        </div>

        {/* Mobile */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 md:hidden"
          aria-label="Ouvrir le menu"
        >
          ☰
        </button>
      </div>
    </header>
  );
}
