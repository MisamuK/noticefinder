import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
        {/* Main footer */}
        <div className="flex flex-col gap-10 md:flex-row md:justify-between md:gap-16">
          {/* Brand */}
          <div className="max-w-sm">
            <Link
              href="/"
              className="group inline-flex items-center gap-3"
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

            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-500">
              Retrouvez facilement les notices de vos meubles, même lorsque
              la version papier a disparu.
            </p>

            {/* Status */}
            <div className="mt-5 inline-flex max-w-full items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />

              <span className="text-xs font-medium text-slate-500">
                Prototype en développement
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-10 sm:gap-16 md:min-w-[320px]">
            {/* Product */}
            <div>
              <h3 className="text-sm font-semibold text-slate-950">
                Produit
              </h3>

              <nav className="mt-4 flex flex-col gap-3">
                <Link
                  href="/"
                  className="w-fit text-sm text-slate-500 transition hover:text-blue-600"
                >
                  Accueil
                </Link>

                <Link
                  href="/search"
                  className="w-fit text-sm text-slate-500 transition hover:text-blue-600"
                >
                  Trouver une notice
                </Link>

                <Link
                  href="/#how-it-works"
                  className="w-fit text-sm text-slate-500 transition hover:text-blue-600"
                >
                  Comment ça marche ?
                </Link>
              </nav>
            </div>

            {/* NoticeFinder */}
            <div>
              <h3 className="text-sm font-semibold text-slate-950">
                NoticeFinder
              </h3>

              <div className="mt-4 flex flex-col gap-3">
                {/* À propos */}
                <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
                  <span>À propos</span>

                  <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-slate-400">
                    Bientôt
                  </span>
                </div>

                {/* Contact */}
                <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
                  <span>Contact</span>

                  <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-slate-400">
                    Bientôt
                  </span>
                </div>

                {/* Aide */}
                <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
                  <span>Aide</span>

                  <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-slate-400">
                    Bientôt
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-slate-100 sm:my-10" />

        {/* Bottom */}
        <div className="flex flex-col gap-3 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 NoticeFinder. Tous droits réservés.
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>Prototype — Projet portfolio</span>

            <span className="hidden h-3 w-px bg-slate-200 sm:block" />

            <span>Version 0.1</span>
          </div>
        </div>
      </div>
    </footer>
  );
}