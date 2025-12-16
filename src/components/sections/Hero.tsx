import React from "react";
import { motion } from "framer-motion";

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pt-12 sm:px-6 sm:pt-16 lg:flex-row lg:items-center lg:gap-16 lg:pt-20">
        <div className="relative z-10 flex-1 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-slate-900/60 px-3 py-1 text-[11px] text-cyan-200 shadow-[0_0_40px_rgba(34,211,238,0.35)] sm:text-xs"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.9)]" />
            Paiements Stripe Connect orchestrés pour la restauration
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
            className="space-y-5"
          >
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              La marketplace qui connecte
              <span className="relative mx-2 inline-block">
                <span className="relative z-10 bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D] bg-clip-text text-transparent">
                  restaurants
                </span>
                <span className="absolute inset-x-0 -bottom-1 h-2 rounded-full bg-gradient-to-r from-[#00C9FF]/25 via-[#40E0D0]/15 to-[#92FE9D]/25 blur-lg" />
              </span>
              et freelances.
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              LES TALENTS centralise la gestion des missions, des réservations et des
              paiements Stripe Connect, dans une interface unique pensée pour les
              équipes de direction, les managers de salle et les freelances
              passionnés.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18 }}
            className="flex flex-col gap-5 sm:flex-row sm:items-center"
          >
            <div className="flex gap-3">
              <motion.button
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] px-6 py-2.5 text-sm font-semibold text-slate-900 shadow-xl shadow-cyan-500/40 sm:px-7 sm:py-3"
              >
                Explorer la démo produit
              </motion.button>
              <motion.button
                whileHover={{ y: -2, borderColor: "rgba(148, 163, 184, 0.9)" }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-100 hover:bg-slate-900 sm:px-6 sm:py-3"
              >
                Découvrir les parcours
              </motion.button>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-400 sm:text-[13px]">
              <div className="flex -space-x-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[url('https://images.pexels.com/photos/1407341/pexels-photo-1407341.jpeg?auto=compress&cs=tinysrgb&w=400')] bg-cover bg-center ring-2 ring-slate-900" />
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[url('https://images.pexels.com/photos/7704874/pexels-photo-7704874.jpeg?auto=compress&cs=tinysrgb&w=400')] bg-cover bg-center ring-2 ring-slate-900" />
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[url('https://images.pexels.com/photos/3184194/pexels-photo-3184194.jpeg?auto=compress&cs=tinysrgb&w=400')] bg-cover bg-center ring-2 ring-slate-900" />
              </div>
              <p>
                Plus de 250 équipes ont déjà validé
                <br className="hidden sm:block" /> l expérience de paiement LES TALENTS.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.12 }}
          className="relative flex-1"
        >
          <div className="relative mx-auto max-w-md rounded-3xl border border-cyan-500/20 bg-slate-900/70 p-4 shadow-[0_18px_70px_rgba(15,23,42,0.75)] backdrop-blur-2xl sm:p-5 md:max-w-lg">
            <div className="mb-3 flex items-center justify-between text-[10px] text-slate-400 sm:text-xs">
              <span className="inline-flex items-center gap-1">
                Vue live · Missions du soir
              </span>
              <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300">
                Stripe Connect prêt
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 rounded-2xl bg-slate-900/80 p-3 ring-1 ring-slate-800/80">
                <p className="text-[11px] font-medium text-slate-200 sm:text-xs">
                  Encours de missions
                </p>
                <p className="text-2xl font-semibold text-white sm:text-3xl">
                  42
                  <span className="ml-1 text-xs font-normal text-emerald-400">
                    +18%
                  </span>
                </p>
                <div className="h-20 rounded-xl bg-gradient-to-b from-slate-800 to-slate-900 p-2">
                  <div className="flex h-full items-end gap-1.5">
                    {[28, 46, 35, 62, 52, 80].map((h, index) => (
                      <motion.div
                        key={index}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{
                          duration: 0.7,
                          delay: 0.1 + index * 0.06,
                          ease: "easeOut",
                        }}
                        className="flex-1 rounded-full bg-gradient-to-t from-cyan-500 to-emerald-400 shadow-[0_0_16px_rgba(45,212,191,0.6)]"
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 rounded-2xl bg-slate-900/80 p-3 ring-1 ring-slate-800/80">
                <div className="flex items-baseline justify-between">
                  <p className="text-[11px] font-medium text-slate-200 sm:text-xs">
                    Volume payé
                  </p>
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300">
                    Auto-payout
                  </span>
                </div>
                <p className="text-xl font-semibold text-white sm:text-2xl">
                  128 400 €
                </p>
                <div className="relative h-16 overflow-hidden rounded-xl bg-gradient-to-r from-[#00C9FF]/10 via-[#40E0D0]/15 to-[#92FE9D]/10">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "86%" }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    className="absolute inset-y-1 left-1 rounded-full bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D] shadow-[0_0_30px_rgba(34,211,238,0.6)]"
                  />
                  <div className="relative flex h-full items-center justify-between px-3 text-[10px] text-slate-200">
                    <span>À la réservation</span>
                    <span>En attente</span>
                    <span>Versé au freelance</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 text-[11px] sm:grid-cols-3 sm:text-xs">
              <div className="rounded-xl bg-slate-900/80 p-3 ring-1 ring-slate-800">
                <p className="text-slate-400">Restauration & hôtellerie</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  184 restaurants actifs
                </p>
              </div>
              <div className="rounded-xl bg-slate-900/80 p-3 ring-1 ring-slate-800">
                <p className="text-slate-400">Freelances disponibles</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  1 240 talents vérifiés
                </p>
              </div>
              <div className="rounded-xl bg-gradient-to-r from-[#00C9FF]/20 via-[#40E0D0]/15 to-[#92FE9D]/20 p-3 ring-1 ring-cyan-400/40">
                <p className="text-slate-100">Temps de paiement moyen</p>
                <p className="mt-1 text-sm font-semibold text-emerald-300">
                  24 h après mission
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

