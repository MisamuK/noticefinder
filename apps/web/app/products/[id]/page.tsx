import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "../../../data/products";

type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;

  const product = products.find((item) => item.id.toString() === id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="NoticeFinder"
              className="h-10 w-10 object-contain"
            />

            <span className="text-[19px] font-bold tracking-tight text-slate-950">
              Notice<span className="text-blue-600">Finder</span>
            </span>
          </Link>

          <Link
            href="/search"
            className="text-sm font-medium text-slate-500 transition hover:text-blue-600"
          >
            ← Rechercher une notice
          </Link>
        </div>
      </header>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 md:py-12 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-400">
          <Link href="/" className="transition hover:text-blue-600">
            Accueil
          </Link>

          <span>/</span>

          <Link href="/search" className="transition hover:text-blue-600">
            Recherche
          </Link>

          <span>/</span>

          <span className="text-slate-600">{product.name}</span>
        </div>

        {/* Product */}
        <section className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
          <div className="grid lg:grid-cols-2">
            {/* Image */}
            <div className="relative min-h-[380px] bg-slate-100 lg:min-h-[600px]">
              <img
                src={product.image}
                alt={product.name}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute left-6 top-6">
                <span className="rounded-full border border-white/60 bg-white/90 px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur">
                  {product.category}
                </span>
              </div>
            </div>

            {/* Information */}
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">
                {product.brand}
              </p>

              <h1 className="mt-4 text-4xl font-bold tracking-[-0.04em] text-slate-950 sm:text-5xl">
                {product.name}
              </h1>

              <p className="mt-4 text-base leading-7 text-slate-500">
                {product.description}
              </p>

              {/* Reference */}
              <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  Référence produit
                </p>

                <p className="mt-2 font-mono text-sm font-semibold text-slate-700">
                  {product.reference}
                </p>
              </div>

              {/* Notice */}
              <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        d="M6 3.5h8.5L19 8v12.5H6V3.5Z"
                        strokeLinejoin="round"
                      />

                      <path d="M14 3.5V8h5" strokeLinejoin="round" />

                      <path d="M9 13h6M9 16h4" strokeLinecap="round" />
                    </svg>
                  </div>

                  <div>
                    <p className="font-bold text-slate-950">
                      Notice disponible
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Notice d'utilisation au format PDF.
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={`/products/${product.id}/notice`}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Ouvrir la notice
                    <span>→</span>
                  </Link>

                  <a
                    href={product.manual}
                    download
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-100"
                  >
                    Télécharger
                    <span>↓</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product information */}
        <section className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Informations
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
              Informations du produit
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-xs font-medium text-slate-400">Marque</p>

              <p className="mt-2 font-semibold text-slate-900">
                {product.brand}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-xs font-medium text-slate-400">Catégorie</p>

              <p className="mt-2 font-semibold text-slate-900">
                {product.category}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-xs font-medium text-slate-400">Référence</p>

              <p className="mt-2 font-mono text-sm font-semibold text-slate-900">
                {product.reference}
              </p>
            </div>
          </div>
        </section>

        {/* Back */}
        <div className="mt-8 text-center">
          <Link
            href="/search"
            className="text-sm font-semibold text-blue-600 transition hover:text-blue-700"
          >
            ← Retour aux résultats
          </Link>
        </div>
      </div>
    </main>
  );
}
