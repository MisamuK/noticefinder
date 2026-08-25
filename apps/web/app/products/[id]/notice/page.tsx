import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "../../../../data/products";

type NoticePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function NoticePage({
  params,
}: NoticePageProps) {
  const { id } = await params;

  const product = products.find(
    (item) => item.id.toString() === id
  );

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-5 sm:px-6 lg:px-8">

          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <img
              src="/images/logo.png"
              alt="NoticeFinder"
              className="h-10 w-10 object-contain"
            />

            <span className="text-[19px] font-bold tracking-tight text-slate-950">
              Notice<span className="text-blue-600">Finder</span>
            </span>
          </Link>

          {/* Product info */}
          <div className="hidden items-center gap-4 md:flex">
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-900">
                {product.name}
              </p>

              <p className="text-xs text-slate-400">
                {product.brand} · {product.reference}
              </p>
            </div>

            <div className="h-8 w-px bg-slate-200" />

            <Link
              href={`/products/${product.id}`}
              className="text-sm font-medium text-slate-500 transition hover:text-blue-600"
            >
              ← Retour au produit
            </Link>
          </div>

          {/* Mobile back */}
          <Link
            href={`/products/${product.id}`}
            className="text-sm font-medium text-slate-500 md:hidden"
          >
            ← Retour
          </Link>

        </div>
      </header>

      {/* Viewer */}
      <section className="mx-auto max-w-[1600px] px-3 py-4 sm:px-5 sm:py-6 lg:px-8">

        {/* Toolbar */}
        <div className="mb-4 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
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
              </svg>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-900">
                Notice d'utilisation
              </p>

              <p className="text-xs text-slate-400">
                Document PDF · Français
              </p>
            </div>

          </div>

          <div className="flex gap-2">

            <a
              href={product.manual}
              download
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
            >
              <span>↓</span>
              <span className="hidden sm:inline">
                Télécharger
              </span>
            </a>

            <a
              href={product.manual}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <span>↗</span>
              <span className="hidden sm:inline">
                Ouvrir dans un nouvel onglet
              </span>
            </a>

          </div>
        </div>

        {/* PDF */}
        <div className="overflow-hidden rounded-2xl border border-slate-300 bg-slate-200 shadow-lg">

          <iframe
            src={product.manual}
            title={`Notice ${product.name}`}
            className="h-[calc(100vh-150px)] min-h-[700px] w-full"
          />

        </div>

      </section>

      {/* Bottom info */}
      <div className="mx-auto max-w-[1600px] px-5 pb-8 lg:px-8">

        <div className="flex flex-col justify-between gap-3 text-xs text-slate-400 sm:flex-row">

          <p>
            NoticeFinder · Document de démonstration
          </p>

          <Link
            href={`/products/${product.id}`}
            className="font-medium text-blue-600 hover:text-blue-700"
          >
            Voir les informations du produit →
          </Link>

        </div>

      </div>

    </main>
  );
}