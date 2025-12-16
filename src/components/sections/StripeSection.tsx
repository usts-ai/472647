import React from "react";
import { motion } from "framer-motion";

const cards = [
  {
    title: "Réservation & capture",
    amount: "450 €",
    detail: "Capture à la réservation",
    accent: "from-[#00C9FF] to-[#40E0D0]",
  },
  {
    title: "Fonds en attente",
    amount: "2 840 €",
    detail: "Sécurisés sur le compte de paiement",
    accent: "from-slate-500 to-slate-300",
  },
  {
    title: "Split automatisé",
    amount: "380 € / 70 €",
    detail: "Freelance / Marketplace",
    accent: "from-emerald-400 to-[#92FE9D]",
  },
];

const StripeSection: React.FC = () => {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,201,255,0.22),transparent_60%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
              Stripe Connect, au cœur de la marketplace
            </p>
            <h2 className="text-balance text-2xl font-semibold text-white sm:text-3xl lg:text-4xl">
              Visualisez le flux financier complet,
              <br className="hidden sm:block" /> comme un tableau de bord
              temps réel.
            </h2>
            <p className="max-w-xl text-sm text-slate-300 sm:text-[15px]">
              Suivez en un coup d œil les montants capturés à la réservation,
              les fonds en attente et les paiements finaux. Chaque mission,
              chaque freelance, chaque restaurant est synchronisé avec Stripe
              Connect.
            </p>
            <div className="grid gap-3 text-xs text-slate-300 sm:grid-cols-2 sm:text-[13px]">
              <div className="rounded-2xl bg-slate-950/70 p-4 ring-1 ring-slate-800">
                <p className="font-semibold text-white">
                  Routes de paiement paramétrées
                </p>
                <p className="mt-1">
                  Encaissez, répartissez, facturez : tout est orchestré par la
                  plateforme, sans manipulations manuelles.
                </p>
              </div>
              <div className="rounded-2xl bg-slate-950/70 p-4 ring-1 ring-slate-800">
                <p className="font-semibold text-white">
                  Visibilité comptable maximale
                </p>
                <p className="mt-1">
                  Les équipes finance bénéficient d un niveau de lecture précis
                  : par site, par freelance, par période.
                </p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 p-4 shadow-[0_22px_70px_rgba(8,47,73,0.9)] sm:p-5">
              <div className="mb-4 flex items-center justify-between text-[11px] text-slate-300 sm:text-xs">
                <span>Vue Stripe Connect · LES TALENTS</span>
                <span className="rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px] text-cyan-200 ring-1 ring-cyan-400/60">
                  Mode démo
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {cards.map((card, index) => (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 30, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.1 * index,
                      ease: "easeOut",
                    }}
                    className="relative overflow-hidden rounded-2xl bg-slate-950/90 p-3 text-[11px] text-slate-200 ring-1 ring-slate-800/90 sm:text-xs"
                  >
                    <div
                      className={`pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${card.accent}`}
                    />
                    <div className="space-y-2 pt-2.5">
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
                        {card.title}
                      </p>
                      <p className="text-lg font-semibold text-white sm:text-xl">
                        {card.amount}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {card.detail}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-4 grid gap-3 text-[11px] sm:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] sm:text-xs">
                <div className="relative overflow-hidden rounded-2xl bg-slate-950/80 p-3 ring-1 ring-slate-800">
                  <p className="mb-1 text-[11px] font-medium text-slate-300">
                    Timeline des transactions
                  </p>
                  <div className="space-y-1.5">
                    {["Capture", "En attente", "Paiement freelance"].map(
                      (label, index) => (
                        <div key={label} className="flex items-center gap-2">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: ["40%", "78%", "92%"][index] }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 0.7,
                              delay: 0.15 * index,
                              ease: "easeOut",
                            }}
                            className="h-1.5 rounded-full bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D]"
                          />
                          <span className="text-[10px] text-slate-400">
                            {label}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-950/80 p-3 ring-1 ring-slate-800">
                  <p className="mb-1 text-[11px] font-medium text-slate-300">
                    Indicateurs clés
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-300">
                    <div>
                      <p className="text-[10px] text-slate-400">
                        Paiements automatiques
                      </p>
                      <p className="text-sm font-semibold text-emerald-300">
                        97 %
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400">
                        Anomalies détectées
                      </p>
                      <p className="text-sm font-semibold text-amber-300">
                        0,4 %
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StripeSection;

