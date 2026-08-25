export default function WhyNoticeFinder() {
  const benefits = [
    {
      number: "01",
      title: "Rapide",
      description:
        "Quelques mots suffisent pour retrouver la notice dont vous avez besoin.",
    },
    {
      number: "02",
      title: "Simple",
      description:
        "Recherchez par nom, marque ou référence sans avoir besoin de connaître toutes les informations du produit.",
    },
    {
      number: "03",
      title: "Accessible",
      description:
        "Consultez vos notices depuis votre ordinateur, votre tablette ou votre smartphone.",
    },
  ];

  return (
    <section className="bg-white px-5 py-16 sm:px-6 sm:py-20 md:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] bg-slate-950 shadow-2xl shadow-slate-200/60 sm:rounded-[2rem]">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
          {/* ================================================== */}
          {/* LEFT */}
          {/* ================================================== */}

          <div className="relative overflow-hidden px-6 py-10 sm:px-10 sm:py-14 lg:px-12 lg:py-16">
            {/* Decorative glow */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-600/30 blur-3xl sm:h-72 sm:w-72" />

            <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-blue-800/20 blur-3xl sm:h-80 sm:w-80" />

            <div className="relative">
              {/* Badge */}
              <span className="inline-flex rounded-full border border-blue-400/20 bg-blue-500/10 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-blue-400 sm:px-4 sm:text-xs">
                Pourquoi NoticeFinder ?
              </span>

              {/* Title */}
              <h2 className="mt-6 max-w-lg text-3xl font-bold leading-[1.1] tracking-[-0.035em] text-white sm:text-4xl md:text-5xl">
                Une meilleure façon de retrouver ses notices.
              </h2>

              {/* Description */}
              <p className="mt-5 max-w-md text-[15px] leading-7 text-slate-400 sm:mt-6 sm:text-base">
                Une notice perdue ne devrait jamais devenir un problème.
                NoticeFinder rend la recherche rapide, simple et accessible.
              </p>

              {/* ================================================== */}
              {/* VISUAL */}
              {/* ================================================== */}

              <div className="relative mt-10 h-32 sm:mt-12 sm:h-36">
                {/* Back document */}
                <div className="absolute left-2 top-7 h-24 w-36 -rotate-6 rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:left-4 sm:w-40">
                  <div className="h-2 w-16 rounded-full bg-white/10" />

                  <div className="mt-4 h-2 w-24 rounded-full bg-white/[0.07]" />

                  <div className="mt-2 h-2 w-20 rounded-full bg-white/[0.07]" />
                </div>

                {/* Main document */}
                <div className="absolute left-16 top-0 h-28 w-44 rotate-[4deg] rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-500/20 to-blue-900/10 p-4 shadow-2xl shadow-blue-950/50 backdrop-blur sm:left-24 sm:w-48 sm:p-5">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg">
                      <img
                        src="/images/logoo.png"
                        alt="NoticeFinder"
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div>
                      <div className="h-2 w-16 rounded-full bg-white/20 sm:w-20" />

                      <div className="mt-2 h-1.5 w-10 rounded-full bg-white/10 sm:w-12" />
                    </div>
                  </div>

                  <div className="mt-5 h-2 w-28 rounded-full bg-white/10 sm:w-32" />

                  <div className="mt-2 h-2 w-20 rounded-full bg-white/[0.07] sm:w-24" />
                </div>

                {/* Check */}
                <div className="absolute bottom-0 right-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-lg font-bold text-white shadow-lg shadow-blue-950/40 sm:right-4 sm:h-12 sm:w-12">
                  ✓
                </div>
              </div>
            </div>
          </div>

          {/* ================================================== */}
          {/* RIGHT */}
          {/* ================================================== */}

          <div className="bg-slate-50 px-6 py-9 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
            <div className="divide-y divide-slate-200">
              {benefits.map((benefit) => (
                <div
                  key={benefit.number}
                  className="group flex gap-4 py-6 first:pt-0 last:pb-0 sm:gap-5 sm:py-7"
                >
                  {/* Number */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[10px] font-bold text-blue-600 transition duration-200 group-hover:bg-blue-600 group-hover:text-white sm:text-xs">
                    {benefit.number}
                  </div>

                  {/* Content */}
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold tracking-tight text-slate-950 sm:text-xl">
                      {benefit.title}
                    </h3>

                    <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500 sm:text-base">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* ================================================== */}
            {/* BOTTOM INFO */}
            {/* ================================================== */}

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:mt-10 sm:items-center">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-600">
                ✓
              </div>

              <p className="text-sm font-medium leading-5 text-slate-600">
                Commencez votre recherche sans créer de compte.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}