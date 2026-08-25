export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Recherchez votre meuble",
      description:
        "Entrez le nom, la marque ou la référence de votre meuble.",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-6 w-6"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <circle cx="11" cy="11" r="6.5" />
          <path
            d="m16 16 4.5 4.5"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      number: "02",
      title: "Identifiez la notice",
      description:
        "Comparez les produits proposés pour trouver exactement le bon modèle.",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-6 w-6"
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
            d="m9 14 1.8 1.8L15 12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      number: "03",
      title: "Consultez le PDF",
      description:
        "Ouvrez votre notice directement en ligne ou téléchargez-la.",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-6 w-6"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path
            d="M12 3v12"
            strokeLinecap="round"
          />

          <path
            d="m7.5 10.5 4.5 4.5 4.5-4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M5 20.5h14"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-y border-slate-100 bg-slate-50"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[700px] -translate-x-1/2 rounded-full bg-blue-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-6 md:py-28 lg:px-8">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-600 shadow-sm">
            Comment ça marche ?
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-[-0.03em] text-slate-950 sm:text-4xl md:text-5xl">
            Retrouvez votre notice
            <span className="block text-blue-600">
              en 3 étapes simples.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
            Pas besoin de fouiller dans vos cartons ou de retrouver
            votre facture. NoticeFinder vous accompagne simplement.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mx-auto mt-16 max-w-6xl">

          {/* Progress line */}
          <div className="absolute left-[16.66%] right-[16.66%] top-10 hidden h-px bg-gradient-to-r from-blue-100 via-blue-300 to-blue-100 md:block" />

          <div className="grid gap-12 md:grid-cols-3 md:gap-8">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="group relative text-center"
              >
                {/* Icon */}
                <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-slate-200 bg-white text-blue-600 shadow-lg shadow-slate-200/60 transition duration-300 group-hover:-translate-y-1 group-hover:border-blue-200 group-hover:shadow-xl group-hover:shadow-blue-100/50">
                  {step.icon}

                  {/* Number */}
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white shadow-sm">
                    {step.number}
                  </span>
                </div>

                {/* Connector on mobile */}
                {index < steps.length - 1 && (
                  <div className="mx-auto mt-8 h-8 w-px bg-slate-200 md:hidden" />
                )}

                {/* Content */}
                <h3 className="mt-7 text-xl font-bold tracking-tight text-slate-950">
                  {step.title}
                </h3>

                <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-500 sm:text-base">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Help card */}
        <div className="mx-auto mt-20 max-w-4xl">
          <div className="group flex flex-col items-center gap-5 rounded-3xl border border-blue-100 bg-white p-6 shadow-xl shadow-blue-100/30 transition duration-300 hover:shadow-2xl hover:shadow-blue-100/40 sm:flex-row sm:p-7">

            {/* Icon */}
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-xl transition duration-300 group-hover:bg-blue-600 group-hover:scale-105">
              <span className="transition group-hover:grayscale">
                💡
              </span>
            </div>

            {/* Text */}
            <div className="flex-1 text-center sm:text-left">
              <h3 className="font-bold tracking-tight text-slate-950">
                Vous ne connaissez pas la référence ?
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                Aucun problème. Recherchez simplement le nom ou la
                marque de votre meuble pour commencer.
              </p>
            </div>

            {/* Button */}
            <a
              href="/search"
              className="shrink-0 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
            >
              Commencer
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}