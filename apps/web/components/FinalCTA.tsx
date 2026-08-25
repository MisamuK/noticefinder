import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="bg-white px-5 py-20 sm:px-6 md:py-28 lg:px-8">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-blue-600 px-7 py-14 text-center sm:px-10 sm:py-16 md:px-16 md:py-20">
        {/* Decorations */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-blue-900/20 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-50">
            Une notice vous manque ?
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Retrouvez-la en quelques secondes.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-blue-100 sm:text-lg">
            Recherchez votre meuble par son nom, sa marque ou sa
            référence et accédez directement à sa notice.
          </p>

          <Link
            href="/search"
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-blue-600 shadow-lg shadow-blue-900/20 transition hover:bg-blue-50 hover:shadow-xl"
          >
            Rechercher une notice
            <span className="ml-2">→</span>
          </Link>

          <p className="mt-5 text-xs text-blue-200">
            Aucun compte nécessaire pour commencer.
          </p>
        </div>
      </div>
    </section>
  );
}