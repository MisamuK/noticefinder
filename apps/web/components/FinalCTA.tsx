import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 md:py-28 lg:px-8">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[1.5rem] bg-blue-600 px-6 py-12 text-center sm:rounded-[2rem] sm:px-10 sm:py-16 md:px-16 md:py-20">
        {/* Decorations */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-56 w-56 rounded-full bg-white/10 blur-3xl sm:h-64 sm:w-64" />

        <div className="pointer-events-none absolute -bottom-28 -right-24 h-64 w-64 rounded-full bg-blue-900/20 blur-3xl sm:-bottom-32 sm:-right-20 sm:h-80 sm:w-80" />

        {/* Content */}
        <div className="relative mx-auto max-w-3xl">
          {/* Badge */}
          <span className="inline-flex max-w-full items-center justify-center rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-blue-50 sm:px-4 sm:text-sm">
            Une notice vous manque ?
          </span>

          {/* Title */}
          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-[-0.03em] text-white sm:mt-6 sm:text-4xl md:text-5xl">
            Retrouvez-la en quelques secondes.
          </h2>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-blue-100 sm:mt-5 sm:text-base sm:leading-7 md:text-lg">
            Recherchez votre meuble par son nom, sa marque ou sa
            référence et accédez directement à sa notice.
          </p>

          {/* CTA */}
          <div className="mt-7 sm:mt-8">
            <Link
              href="/search"
              className="inline-flex min-h-[50px] w-full items-center justify-center rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-blue-600 shadow-lg shadow-blue-900/20 transition hover:bg-blue-50 hover:shadow-xl sm:w-auto sm:px-7"
            >
              Rechercher une notice
              <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          {/* Small text */}
          <p className="mt-4 text-xs text-blue-200 sm:mt-5">
            Aucun compte nécessaire pour commencer.
          </p>
        </div>
      </div>
    </section>
  );
}