"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="group flex items-center gap-3"
        >
          <img
            src="/images/logo.png"
            alt="NoticeFinder"
            className="h-10 w-10 object-contain transition duration-200 group-hover:scale-105"
          />

          <span className="text-[19px] font-bold tracking-[-0.02em] text-slate-950">
            Notice<span className="text-blue-600">Finder</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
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

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            href="/search"
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md"
          >
            Trouver une notice
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 md:hidden"
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
        >
          <span
            className={`absolute h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
              isOpen ? "rotate-45" : "-translate-y-1.5"
            }`}
          />

          <span
            className={`absolute h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
              isOpen ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </div>

      {/* ================================================== */}
      {/* MOBILE MENU */}
      {/* ================================================== */}

      <div
        className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 md:hidden ${
          isOpen
            ? "max-h-[400px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <nav className="mx-auto max-w-7xl px-5 py-5 sm:px-6">
          <div className="flex flex-col">
            {/* Accueil */}
            <Link
              href="/"
              onClick={closeMenu}
              className="rounded-xl px-4 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
            >
              Accueil
            </Link>

            {/* Search */}
            <Link
              href="/search"
              onClick={closeMenu}
              className="rounded-xl px-4 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
            >
              Trouver une notice
            </Link>

            {/* How it works */}
            <a
              href="/#how-it-works"
              onClick={closeMenu}
              className="rounded-xl px-4 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
            >
              Comment ça marche ?
            </a>

            {/* Mobile CTA */}
            <Link
              href="/search"
              onClick={closeMenu}
              className="mt-3 flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              Trouver une notice
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}