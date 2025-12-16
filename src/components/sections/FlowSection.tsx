import React from "react";
import { motion } from "framer-motion";

const steps = [
  {
    label: "Restaurants",
    title: "Publiez vos besoins en quelques secondes",
    description:
      "Créez des missions ultra ciblées : service du soir, brunch, événement privatisé ou renfort cuisine. LES TALENTS se charge du reste.",
    badge: "Profil restaurant",
  },
  {
    label: "Freelances",
    title: "Les talents postulent en temps réel",
    description:
      "Les freelances vérifiés reçoivent vos missions, répondent avec leurs disponibilités et tarifs, et confirment en un clic.",
    badge: "Profil freelance",
  },
  {
    label: "Stripe Connect",
    title: "Paiement sécurisé, split automatisé",
    description:
      "À la réservation, les fonds sont capturés, sécurisés, puis versés automatiquement au freelance et à la plateforme en fin de mission.",
    badge: "Flux financier",
  },
];

const FlowSection: React.FC = () => {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/40 via-slate-950/0 to-transparent" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
              Un seul flux, trois expériences
            </p>
            <h2 className="text-balance text-2xl font-semibold text-white sm:text-3xl lg:text-4xl">
              Une expérience pensée pour le restaurant,
              <br className="hidden sm:block" /> le freelance et la finance.
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-300 sm:text-[15px]">
            Visualisez l ensemble du parcours, du besoin de renfort jusqu au
            paiement final. Sans friction, sans feuilles Excel, sans
            approximations sur les montants versés.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.article
              key={step.label}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.1 * index, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/70 p-4 sm:p-5"
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen blur-3xl transition-opacity duration-500 group-hover:opacity-60">
                {index === 2 ? (
                  <div className="h-full w-full bg-[radial-gradient(circle_at_0%_0%,rgba(0,201,255,0.45),transparent_60%),radial-gradient(circle_at_100%_100%,rgba(146,254,157,0.4),transparent_55%)]" />
                ) : (
                  <div className="h-full w-full bg-[radial-gradient(circle_at_0%_0%,rgba(148,163,184,0.4),transparent_55%),radial-gradient(circle_at_100%_100%,rgba(148,163,184,0.35),transparent_55%)]" />
                )}
              </div>
              <div className="relative flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center rounded-full bg-slate-900/90 px-2.5 py-1 text-[11px] font-medium text-slate-100 ring-1 ring-slate-700/80">
                    {step.badge}
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900/90 text-[11px] text-slate-300 ring-1 ring-slate-700/70">
                    0{index + 1}
                  </span>
                </div>
                <div className="space-y-1">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                    {step.label}
                  </p>
                  <h3 className="text-sm font-semibold text-white sm:text-[15px]">
                    {step.title}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                  {step.description}
                </p>
                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Timeline visualisée en temps réel</span>
                  <span className="rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px] text-cyan-300">
                    Vue démo
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlowSection;

