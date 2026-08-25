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
    <section className="bg-white px-5 py-20 sm:px-6 md:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-slate-950">

        <div className="grid lg:grid-cols-[0.9fr_1.1fr]">

          {/* Left */}
          <div className="relative overflow-hidden px-7 py-12 sm:px-10 sm:py-14 lg:px-12 lg:py-16">

            {/* Decorative glow */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-600/30 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-blue-800/20 blur-3xl" />

            <div className="relative">

              <span className="inline-flex rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-400">
                Pourquoi NoticeFinder ?
              </span>

              <h2 className="mt-6 max-w-lg text-3xl font-bold leading-tight tracking-[-0.03em] text-white sm:text-4xl md:text-5xl">
                Une meilleure façon de retrouver ses notices.
              </h2>

              <p className="mt-6 max-w-md text-base leading-7 text-slate-400">
                Une notice perdue ne devrait jamais devenir un problème.
                NoticeFinder rend la recherche rapide, simple et accessible.
              </p>

              {/* Visual */}
              <div className="relative mt-12 hidden h-36 sm:block">

                {/* Back document */}
                <div className="absolute left-4 top-7 h-24 w-40 rotate-[-8deg] rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="h-2 w-16 rounded-full bg-white/10" />
                  <div className="mt-4 h-2 w-24 rounded-full bg-white/[0.07]" />
                  <div className="mt-2 h-2 w-20 rounded-full bg-white/[0.07]" />
                </div>

                {/* Main document */}
                <div className="absolute left-24 top-0 h-28 w-48 rotate-[4deg] rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-500/20 to-blue-900/10 p-5 shadow-2xl shadow-blue-950/50 backdrop-blur">

                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg">
                    <img src="/images/logoo.png" alt="" className="h-full w-full object-contain"  />
                    </div>

                    <div>
                      <div className="h-2 w-20 rounded-full bg-white/20" />
                      <div className="mt-2 h-1.5 w-12 rounded-full bg-white/10" />
                    </div>
                  </div>

                  <div className="mt-5 h-2 w-32 rounded-full bg-white/10" />
                  <div className="mt-2 h-2 w-24 rounded-full bg-white/[0.07]" />

                </div>

                {/* Check */}
                <div className="absolute bottom-0 right-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-950/40">
                  ✓
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="bg-slate-50 px-7 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14">

            <div className="divide-y divide-slate-200">

              {benefits.map((benefit) => (
                <div
                  key={benefit.number}
                  className="group flex gap-5 py-7 first:pt-0 last:pb-0"
                >

                  {/* Number */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-xs font-bold text-blue-600 transition duration-200 group-hover:bg-blue-600 group-hover:text-white">
                    {benefit.number}
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-slate-950">
                      {benefit.title}
                    </h3>

                    <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500 sm:text-base">
                      {benefit.description}
                    </p>
                  </div>

                </div>
              ))}

            </div>

            {/* Bottom info */}
            <div className="mt-10 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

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