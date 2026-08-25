import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "../../../data/products";
import Navbar from "../../../components/Navbar";

type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { id } = await params;

  const product = products.find(
    (item) => item.id.toString() === id
  );

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navbar */}
      <Navbar />

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 md:py-12 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-400 sm:mb-8 sm:text-sm">
          <Link
            href="/"
            className="transition hover:text-blue-600"
          >
            Accueil
          </Link>

          <span>/</span>

          <Link
            href="/search"
            className="transition hover:text-blue-600"
          >
            Recherche
          </Link>

          <span>/</span>

          <span className="max-w-[180px] truncate text-slate-600 sm:max-w-none">
            {product.name}
          </span>
        </div>

        {/* Product */}
        <section className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm sm:rounded-[2rem]">
          <div className="grid lg:grid-cols-2">
            {/* Image */}
            <div className="relative aspect-[4/3] bg-slate-100 sm:aspect-[16/10] lg:aspect-auto lg:min-h-[600px]">
              <img
                src={product.image}
                alt={product.name}
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* Category */}
              <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
                <span className="rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-slate-700 shadow-sm backdrop-blur sm:px-4 sm:py-2 sm:text-xs">
                  {product.category}
                </span>
              </div>
            </div>

            {/* Information */}
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
              {/* Brand */}
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600 sm:text-sm">
                {product.brand}
              </p>

              {/* Title */}
              <h1 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.04em] text-slate-950 sm:mt-4 sm:text-5xl">
                {product.name}
              </h1>

              {/* Description */}
              <p className="mt-4 text-sm leading-6 text-slate-500 sm:text-base sm:leading-7">
                {product.description}
              </p>

              {/* Reference */}
              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:mt-8 sm:p-5">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400 sm:text-xs">
                  Référence produit
                </p>

                <p className="mt-2 break-all font-mono text-sm font-semibold text-slate-700">
                  {product.reference}
                </p>
              </div>

              {/* Notice */}
              <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50 p-4 sm:mt-5 sm:p-5">
                <div className="flex items-start gap-3 sm:gap-4">
                  {/* Icon */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white sm:h-11 sm:w-11">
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

                      <path
                        d="M14 3.5V8h5"
                        strokeLinejoin="round"
                      />

                      <path
                        d="M9 13h6M9 16h4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-slate-950 sm:text-base">
                      Notice disponible
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                      Notice d'utilisation au format PDF.
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <Link
                    href={`/products/${product.id}/notice`}
                    className="flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
                  >
                    Ouvrir la notice
                    <span>→</span>
                  </Link>

                  <a
                    href={product.manual}
                    download
                    className="flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-100"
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
        <section className="mt-6 rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm sm:mt-8 sm:rounded-[2rem] sm:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Informations
            </p>

            <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
              Informations du produit
            </h2>
          </div>

          <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4">
            {/* Brand */}
            <div className="rounded-2xl bg-slate-50 p-4 sm:p-5">
              <p className="text-xs font-medium text-slate-400">
                Marque
              </p>

              <p className="mt-2 text-sm font-semibold text-slate-900 sm:text-base">
                {product.brand}
              </p>
            </div>

            {/* Category */}
            <div className="rounded-2xl bg-slate-50 p-4 sm:p-5">
              <p className="text-xs font-medium text-slate-400">
                Catégorie
              </p>

              <p className="mt-2 text-sm font-semibold text-slate-900 sm:text-base">
                {product.category}
              </p>
            </div>

            {/* Reference */}
            <div className="rounded-2xl bg-slate-50 p-4 sm:p-5">
              <p className="text-xs font-medium text-slate-400">
                Référence
              </p>

              <p className="mt-2 break-all font-mono text-xs font-semibold text-slate-900 sm:text-sm">
                {product.reference}
              </p>
            </div>
          </div>
        </section>

        {/* Back */}
        <div className="py-8 text-center sm:py-10">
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